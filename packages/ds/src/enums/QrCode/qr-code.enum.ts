/**
 * QR Code error-correction level (Reed-Solomon redundancy budget),
 * as defined by ISO/IEC 18004. See `TQrCodeErrorCorrectionLevel` for
 * the recovery-rate / use-case table.
 */
export enum QR_CODE_ERROR_CORRECTION_LEVEL {
    /** Low error correction. */
    L = 'L',
    /** Medium error correction. */
    M = 'M',
    /** Quartile error correction. */
    Q = 'Q',
    /** High error correction. */
    H = 'H'
}
