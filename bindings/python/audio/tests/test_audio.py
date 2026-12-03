import anyformat_audio

SAMPLE = b"fLaC\x00\x00\x00\x22"


def test_detects_flac_header() -> None:
    result = anyformat_audio.detect(SAMPLE)
    assert result is not None
    assert result.format == "flac"
    assert result.mime_type == "audio/flac"


def test_results_compare_by_value() -> None:
    assert anyformat_audio.detect(SAMPLE) == anyformat_audio.detect(SAMPLE)
    assert "format='flac'" in repr(anyformat_audio.detect(SAMPLE))


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_audio.detect(b"plain text") is None
    assert anyformat_audio.detect(b"") is None


def test_lists_supported_formats() -> None:
    assert "flac" in anyformat_audio.supported_formats()
