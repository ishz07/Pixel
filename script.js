const imageInput = document.getElementById("imageInput");
let filedata;
const canvas = document.createElement('canvas');
const ctx = canvas.getContext("2d");

const uploadBox = document.getElementById("uploadBox");

const btn = document.getElementById('chooseBtn');
let name = document.getElementById('fileName');
let type = document.getElementById('fileType');
let size = document.getElementById('fileSize');
let dimension = document.getElementById('dimensions');
const downloadBtn = document.getElementById("downloadBtn");
const stripbtn = document.getElementById('stripBtn');

let statusText = document.getElementById('status');

let image = document.getElementById('imagePreview');
let newImage = null;

function formatSize(bytes){
    return (bytes / 1024).toFixed(2) + " KB";
}

btn.onclick = () => {
    imageInput.click();
}

imageInput.addEventListener("change", () => {
    filedata = imageInput.files[0];
    if(!filedata) return;

    name.textContent = filedata.name;
    type.textContent = filedata.type;
    size.textContent = `Original: ${formatSize(filedata.size)}`;
    
    const imageURL = URL.createObjectURL(filedata);
    image.src = imageURL;

    image.onload = () => {
    dimension.textContent = `${image.naturalWidth} x ${image.naturalHeight}`;
    }

});

stripbtn.addEventListener("click", () => {

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    ctx.drawImage(image,0,0);

    canvas.toBlob((blob) => { //converting canvas
        if(!blob){
            statusText.textContent = `Conversion failed`;
            return;
        }

        newImage =  blob;

        const originalSize = filedata.size;

        const cleanedSize = blob.size;
        

        size.textContent = `
            Original: ${formatSize(originalSize)} |
            Cleaned: ${formatSize(cleanedSize)}`;

        statusText.textContent = `Metadata stripped succesfully`;

    }, filedata.type);

    }
);

downloadBtn.addEventListener('click', () => {
    if(!newImage) return;

    const temp = URL.createObjectURL(newImage);
    //temporary url for the image

    const link = document.createElement('a');
    link.href = temp;
    link.download = `clean-image.${extension}`;

    link.click();

});

