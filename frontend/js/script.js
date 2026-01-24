document.addEventListener('DOMContentLoaded', () => {
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('file-input');
    const progressBar = document.getElementById('progress-bar');
    const progress = progressBar ? progressBar.firstElementChild : null;

    if (uploadArea) {
        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                handleFileUpload(files[0]);
            }
        });

        fileInput.addEventListener('change', () => {
            if (fileInput.files.length > 0) {
                handleFileUpload(fileInput.files[0]);
            }
        });
    }

    function handleFileUpload(file) {
        const formData = new FormData();
        formData.append('file', file);

        const apiEndpoint = document.body.dataset.apiEndpoint;

        if (apiEndpoint && progressBar && progress) {
            progressBar.style.display = 'block';

            const xhr = new XMLHttpRequest();

            xhr.upload.addEventListener('progress', (e) => {
                if (e.lengthComputable) {
                    const percentComplete = (e.loaded / e.total) * 100;
                    progress.style.width = percentComplete + '%';
                }
            });

            xhr.addEventListener('load', () => {
                const data = JSON.parse(xhr.responseText);
                console.log(data.message);
                progress.style.width = '100%';

                const downloadButton = document.querySelector('.download-button');
                if (downloadButton) {
                    downloadButton.href = data.downloadUrl;
                    downloadButton.style.display = 'block';
                }
            });

            xhr.addEventListener('error', () => {
                const errorMessage = document.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.textContent = 'An error occurred during the file upload. Please try again.';
                    errorMessage.style.display = 'block';
                }
                console.error('Error:', xhr.statusText);
            });

            xhr.open('POST', apiEndpoint);
            xhr.send(formData);
        }
    }
});
