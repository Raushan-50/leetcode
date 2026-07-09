

In video link Public_id is most important ,we can get the video just by using public id

*as anybody can use this link and get our video therefore we have to make it secure by:-*

1>. we can add signature in the link of the video
    In Signature we can attach time stamp with signature means its validation time 
                 OR
2>. we can send token


// Video ka URL send with getProblemById only why need other fetch req


The FormData interface provides a way to construct a set of key/value pairs representing form fields and their values, which can be sent using the fetch(), XMLHttpRequest.send() or navigator.sendBeacon() methods. It uses the same format a form would use if the encoding type were set to "multipart/form-data".

**FormData is used to upload videos**

https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/video/upload