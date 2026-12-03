import anyformat_image

SAMPLE = b"\x89PNG\r\n\x1a\n"


def test_detects_png_header() -> None:
    result = anyformat_image.detect(SAMPLE)
    assert result is not None
    assert result.format == "png"
    assert result.mime_type == "image/png"


def test_results_compare_by_value() -> None:
    assert anyformat_image.detect(SAMPLE) == anyformat_image.detect(SAMPLE)
    assert "format='png'" in repr(anyformat_image.detect(SAMPLE))


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_image.detect(b"plain text") is None
    assert anyformat_image.detect(b"") is None


def test_lists_supported_formats() -> None:
    assert "png" in anyformat_image.supported_formats()
