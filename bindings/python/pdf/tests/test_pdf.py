import anyformat_pdf


def test_reads_header_version() -> None:
    assert anyformat_pdf.detect_version(b"%PDF-1.7\n") == "1.7"
    assert anyformat_pdf.detect_version(b"%PDF-2.0\n") == "2.0"


def test_detects_pdf_data() -> None:
    assert anyformat_pdf.is_pdf(b"%PDF-1.4\n")
    assert not anyformat_pdf.is_pdf(b"plain text")


def test_returns_none_for_unknown_data() -> None:
    assert anyformat_pdf.detect_version(b"plain text") is None
    assert anyformat_pdf.detect_version(b"") is None
