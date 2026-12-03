import anyformat_video

SAMPLE = b"\x1a\x45\xdf\xa3\x9f\x42\x82\x84webm"


def test_detects_webm_header() -> None:
    result = anyformat_video.detect(SAMPLE)
    assert result is not None
    assert result.format == "webm"
    assert result.mime_type == "video/webm"


def test_results_compare_by_value() -> None:
    assert anyformat_video.detect(SAMPLE) == anyformat_video.detect(SAMPLE)
    assert "format='webm'" in repr(anyformat_video.detect(SAMPLE))


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_video.detect(b"plain text") is None
    assert anyformat_video.detect(b"") is None


def test_lists_supported_formats() -> None:
    assert "webm" in anyformat_video.supported_formats()
