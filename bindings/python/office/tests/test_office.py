import anyformat_office

SAMPLE = b"{\\rtf1\\ansi"


def test_detects_rtf_header() -> None:
    result = anyformat_office.detect(SAMPLE)
    assert result is not None
    assert result.format == "rtf"
    assert result.mime_type == "application/rtf"


def test_results_compare_by_value() -> None:
    assert anyformat_office.detect(SAMPLE) == anyformat_office.detect(SAMPLE)
    assert "format='rtf'" in repr(anyformat_office.detect(SAMPLE))


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_office.detect(b"plain text") is None
    assert anyformat_office.detect(b"") is None


def test_lists_supported_formats() -> None:
    assert "rtf" in anyformat_office.supported_formats()
