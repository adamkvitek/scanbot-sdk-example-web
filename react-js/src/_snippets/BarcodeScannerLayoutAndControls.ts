/**
 * This code snippet is to be used only as a part of the website documentation.
 * It is not intended for any use outside of the support of documentation by Scanbot SDK GmbH employees.
 *
 * For maintainers: whenever changing this code, ensure that links using it are still pointing to valid lines!
 */

import ScanbotSDK from "scanbot-web-sdk/ui";
import { CameraFacingMode, IBarcodeScannerHandle } from "scanbot-web-sdk/@types";

// Mock the ScanbotSDK initialization for this snippet
const sdk = await ScanbotSDK.initialize({ licenseKey: "", enginePath: "" });

export class BarcodeScannerLayoutAndControls {

    async scannerInLayout() {
        const title = document.createElement("p");
        title.textContent = "Scan the code on the package";
        // The scanner fills its container, so the container needs a height.
        const container = document.createElement("div");
        container.style.height = "260px";
        const resultText = document.createElement("p");
        resultText.textContent = "Nothing scanned yet";
        document.body.append(title, container, resultText);

        const scanner = await sdk.createBarcodeScanner({
            container: container,
            onBarcodesDetected: (result) => {
                resultText.textContent = result.barcodes[0].text;
            },
        });
    }

    async buttonsOverScanner(wrapper: HTMLElement) {
        wrapper.style.position = "relative";
        wrapper.style.height = "100vh";

        // The scanner removes all children of its container, so the button goes next to it.
        const container = document.createElement("div");
        container.style.height = "100%";
        const closeButton = document.createElement("button");
        closeButton.textContent = "Close";
        closeButton.style.position = "absolute";
        closeButton.style.top = "16px";
        closeButton.style.right = "16px";
        closeButton.style.zIndex = "10";
        wrapper.append(container, closeButton);

        const scanner = await sdk.createBarcodeScanner({ container: container });
        closeButton.addEventListener("click", () => {
            scanner.dispose();
            closeButton.remove();
        });
    }

    async pauseAfterScan(resultText: HTMLElement, nextButton: HTMLButtonElement) {
        let scanner: IBarcodeScannerHandle | undefined;
        nextButton.hidden = true;
        scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            onBarcodesDetected: (result) => {
                // An image that was already in analysis can still deliver a result after the pause.
                if (scanner?.isDetectionPaused()) {
                    return;
                }
                // The camera preview keeps running. Only the recognition stops.
                scanner?.pauseDetection();
                resultText.textContent = result.barcodes[0].text;
                nextButton.hidden = false;
            },
        });
        nextButton.addEventListener("click", () => {
            nextButton.hidden = true;
            scanner?.resumeDetection();
        });
    }

    flashlight(scanner: IBarcodeScannerHandle, torchButton: HTMLButtonElement) {
        // Whether the scanner can control the flashlight depends on the browser and the camera.
        torchButton.hidden = !scanner.getActiveCameraInfo()?.supportsTorchControl;
        // The scanner has no method that reads the flashlight state, so the app keeps it.
        let torchOn = false;
        torchButton.addEventListener("click", async () => {
            torchOn = !torchOn;
            await scanner.setTorchState(torchOn);
        });
    }

    zoom(scanner: IBarcodeScannerHandle, zoomButton: HTMLButtonElement) {
        // The scanner has no method that reads the zoom, so the app keeps it.
        let zoom = 1;
        zoomButton.addEventListener("click", () => {
            zoom = zoom === 1 ? 2 : 1;
            scanner.setZoom(zoom);
        });
    }

    camera(scanner: IBarcodeScannerHandle, cameraButton: HTMLButtonElement) {
        // "environment" is the back camera and the default, "user" the front camera.
        let facingMode: CameraFacingMode = "environment";
        cameraButton.addEventListener("click", async () => {
            facingMode = facingMode === "environment" ? "user" : "environment";
            await scanner.setFacingMode(facingMode);
        });
    }

    async colorsBeforeFirstFrame() {
        const scanner = await sdk.createBarcodeScanner({
            containerId: "<SCANNER-CONTAINER-ID>",
            // Fills the scanner until the camera delivers its first image. The default is black.
            backgroundColor: "#3949AB",
            spinnerColor: "#FFFFFF",
        });
    }

    async deniedPermission(container: HTMLElement) {
        try {
            await sdk.createBarcodeScanner({ container: container });
        } catch (error) {
            if (error instanceof Error && error.name === "MediaError_PermissionDenied") {
                // The scanner has removed itself, so the container can display a message.
                container.textContent = "Allow camera access in the browser settings to scan barcodes.";
                return;
            }
            throw error;
        }
    }
}
