/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */

import ScanbotSDK from "scanbot-web-sdk/ui";

// Mock the ScanbotSDK initialization for this snippet
const sdk = await ScanbotSDK.initialize({ licenseKey: "", enginePath: "" });

export class BarcodeScannerViewfinder {

    async size() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            finder: {
                _type: "ViewFinderConfiguration",
                // Width to height. The viewfinder takes the largest size with this ratio that fits.
                aspectRatio: { width: 3, height: 1 },
                // Upper limit in px. The aspect ratio stays the same.
                maxWidth: 600,
            },
        });
    }

    async position() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            finder: {
                _type: "ViewFinderConfiguration",
                maxWidth: 300,
                // Minimum distances to the edges of the scanner in px.
                // The large bottom inset moves the viewfinder up.
                minimumInsets: { top: 16, left: 16, right: 16, bottom: 200 },
            },
        });
    }

    async updateWhileScanning(typeButton: HTMLButtonElement) {
        let oneD = true;
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            finder: {
                _type: "ViewFinderConfiguration",
                aspectRatio: { width: 3, height: 1 },
                maxWidth: 600,
            },
        });
        typeButton.addEventListener("click", () => {
            oneD = !oneD;
            // Only the given values change. maxWidth stays at 600.
            scanner.updateConfiguration({
                finder: {
                    _type: "ViewFinderConfiguration",
                    aspectRatio: oneD ? { width: 3, height: 1 } : { width: 1, height: 1 },
                },
            });
        });
    }

    async colors() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            finder: {
                _type: "ViewFinderConfiguration",
                // The alpha value sets the transparency.
                overlayColor: "rgba(26, 35, 126, 0.6)",
                style: {
                    // FinderStrokedStyle draws the whole outline, FinderCorneredStyle only the corners.
                    _type: "FinderStrokedStyle",
                    strokeColor: "#FFC107",
                    strokeWidth: 6,
                    cornerRadius: 4,
                },
            },
        });
    }

    async userGuidance() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            userGuidance: {
                title: {
                    text: "Point the camera at the barcode on the package",
                    color: "#FFFFFF",
                },
                background: {
                    fillColor: "rgba(0, 0, 0, 0.6)",
                },
            },
        });
    }

    async hide() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            finder: {
                _type: "ViewFinderConfiguration",
                // The scanner reads barcodes in the whole camera image.
                visible: false,
            },
        });
    }
}
