function sendEmail() {
    var params = {
        name: document.getElementById("ema1").value,
        email: document.getElementById("ema2").value,
        message: document.getElementById("ema4").value,
        subject: document.getElementById("ema3").value,

    };
    const serviceID = "service_aact0qd";
    const templateID = "template_yug16er";

    emailjs.send(serviceID, templateID, params)
        .then(
            res => {
                document.getElementById("ema1").value = "";
                document.getElementById("ema2").value = "";
                document.getElementById("ema4").value = "";
                document.getElementById("ema3").value = "";

                console.log(res);
                alert("your message send succesfully");
            })
        .catch((err) => {
            console.log(err);
            alert("Failed to send message");
        });

}
