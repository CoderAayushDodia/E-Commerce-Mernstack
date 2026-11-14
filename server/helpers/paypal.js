const paypal = require('paypal-rest-sdk');

paypal.configure({
    mode: 'sandbox',
    client_id: "BAAPStiSoQbekDnJn0ksunTTxy39os2GZ9PhAOvrZnWPdYK8pS7oLGp8_R_ROoTkbsbCV5PN24vCy3IObI",
    client_secret: "ECqMky0_6WALrPMIJaDSMRhK1vSvtFtAB3gdCuaQcCXITPshKW52yFKiuUgUpXa55Lh0knZJ-nIpBmtZ",
})

module.exports = paypal;