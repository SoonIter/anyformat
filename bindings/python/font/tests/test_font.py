import anyformat_font

SAMPLE = b"wOF2OTTO"


def test_detects_woff2_header() -> None:
    result = anyformat_font.detect(SAMPLE)
    assert result is not None
    assert result.format == "woff2"
    assert result.mime_type == "font/woff2"


def test_results_compare_by_value() -> None:
    assert anyformat_font.detect(SAMPLE) == anyformat_font.detect(SAMPLE)
    assert "format='woff2'" in repr(anyformat_font.detect(SAMPLE))


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_font.detect(b"plain text") is None
    assert anyformat_font.detect(b"") is None


def test_lists_supported_formats() -> None:
    assert "woff2" in anyformat_font.supported_formats()
