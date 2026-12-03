//! Node.js binding for `anyformat_image`.

#![deny(clippy::all)]

use anyformat_image::ImageFormat;
use napi_derive::napi;

/// A format identified by `detect`.
#[napi(object)]
pub struct DetectedFormat {
    /// The stable lowercase identifier of the format, for example `"png"`.
    pub format: String,
    /// The most common MIME type of the format.
    pub mime_type: String,
}

impl From<ImageFormat> for DetectedFormat {
    fn from(format: ImageFormat) -> Self {
        Self {
            format: format.as_str().to_owned(),
            mime_type: format.mime_type().to_owned(),
        }
    }
}

/// Identifies the image format of `data` from its leading bytes.
///
/// Returns `null` when the format is not recognized.
#[napi]
pub fn detect(data: &[u8]) -> Option<DetectedFormat> {
    anyformat_image::detect(data).map(DetectedFormat::from)
}

/// Returns the identifiers of every format that `detect` can return.
#[napi]
pub fn supported_formats() -> Vec<&'static str> {
    ImageFormat::ALL
        .iter()
        .copied()
        .map(ImageFormat::as_str)
        .collect()
}
