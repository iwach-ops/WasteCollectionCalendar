const strasseSelect = document.getElementById("strasseId");
const hausNummerSelect = document.getElementById("hausNummerId");
const termineAnzeige = document.getElementById("termineAnzeigeId");
const hinweiseAnzeige = document.getElementById("hinweiseAnzeigeId");

//const API_BASE_URL = `http://${window.location.hostname}:3000`;


let abfuhrPlatz = {
    strasse: "",
    hausnummer: ""

}

const gespeicherteAdresse = localStorage.getItem("adresse");

const adressObjekt = gespeicherteAdresse
    ? JSON.parse(gespeicherteAdresse)
    : null;

fetch("/strassen")
    //.then(response => response.json())
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP-Fehler: " + response.status);
        }

        return response.json();
    })
    .then(strassen => {
        console.log("Anzahl Straßen:", strassen.length);


        strassen.forEach(strasse => {
            const option = document.createElement("option");

            option.value = strasse;
            option.textContent = strasse;

            strasseSelect.appendChild(option);
        });



        if (adressObjekt?.strasse) {
            strasseSelect.value = adressObjekt.strasse;
            strasseSelect.dispatchEvent(new Event("change"));

        }



    })
    .catch(error => {
        console.error("Fehler beim Laden der Straßen:", error);
        alert("Die Straßenliste konnte nicht geladen werden.");
    });

termineAnzeige.textContent = "Abfuhrtermine werden hier angezeigt";



strasseSelect.addEventListener("change", (event) => {
    const selectedStrasse = strasseSelect.value;



    abfuhrPlatz.strasse = selectedStrasse;
    abfuhrPlatz.hausnummer = "";



    if (event.isTrusted) {
        localStorage.removeItem("adresse");
    }

    hausNummerSelect.hidden = true;
    hausNummerSelect.innerHTML = "";
    termineAnzeige.textContent = "";
    hinweiseAnzeige.textContent = "";

    if (selectedStrasse === "") {
        return;
    }
    console.log("Hausnummern laden für: " + selectedStrasse);



    fetch(`/hausnummern?strasse=${encodeURIComponent(selectedStrasse)}`)
        //.then(response => response.json())
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP-Fehler: " + response.status);
            }
            return response.json();
        })
        .then(hausNummern => {

            if (strasseSelect.value !== selectedStrasse) {
                console.log("Die ausgewählte Straße hat sich geändert. Abbruch der Verarbeitung.");
                return;
            }
            console.log("Hausnummern geladen:", hausNummern);
            console.log("Ist Array:", Array.isArray(hausNummern));

            if (Array.isArray(hausNummern) && hausNummern.length > 0) {

                const placeholder = document.createElement("option");
                placeholder.value = "";
                placeholder.textContent = "Haus auswählen";

                hausNummerSelect.appendChild(placeholder);

                hausNummern.forEach(hausnummer => {
                    const option = document.createElement("option");
                    option.value = hausnummer;
                    option.textContent = hausnummer;
                    hausNummerSelect.appendChild(option);

                });


                if (
                    localStorage.getItem("adresse") !== null &&
                    adressObjekt?.strasse === selectedStrasse &&
                    adressObjekt?.hausnummer &&
                    hausNummern.map(String).includes(adressObjekt.hausnummer)
                ) {
                    hausNummerSelect.value = adressObjekt.hausnummer;
                    hausNummerSelect.dispatchEvent(new Event("change"));
                }


                hausNummerSelect.hidden = false;
            }



        })
        .catch(error => {
            console.error("Fehler beim Laden der Hausnummern:", error);
            alert("Die Hausnummernliste konnte nicht geladen werden.");
        });

});



hausNummerSelect.addEventListener("change", () => {
    const selectedHausNummer = hausNummerSelect.value;
    const selectedStrasse = strasseSelect.value;

    //Notification.requestPermission()

    abfuhrPlatz.hausnummer = selectedHausNummer;

    if (selectedHausNummer) {
        localStorage.setItem("adresse", JSON.stringify(abfuhrPlatz));
    } else {
        localStorage.removeItem("adresse");
    }

    termineAnzeige.textContent = "";
    hinweiseAnzeige.textContent = "";

    if (selectedHausNummer) {
        console.log("Ausgewählte Adresse:", selectedStrasse, " ", selectedHausNummer);





        fetch(`/termine?strasse=${encodeURIComponent(selectedStrasse)}&hausnummer=${encodeURIComponent(selectedHausNummer)}`)

            //.then(response => response.json())

            .then(response => {
                if (!response.ok) {
                    throw new Error("HTTP-Fehler: " + response.status);
                }
                return response.json();
            })
            .then(abfuhrTermine => {

                if (
                    strasseSelect.value !== selectedStrasse ||
                    hausNummerSelect.value !== selectedHausNummer
                ) {
                    return;
                }
                termineAnzeige.textContent =
                    "Restabfall: " + abfuhrTermine["Restabfall"][0] + "\n" +
                    "Bioabfall: " + abfuhrTermine["Bioabfall"][0] + "\n" +
                    "Altpapier: " + abfuhrTermine["Altpapier"][0] + "\n" +
                    "Gelbe Tonne: " + abfuhrTermine["Gelbe Tonne"][0];

                console.log("Abfuhrtermine:", abfuhrTermine);
                console.log(abfuhrPlatz)

                const heute = new Date();
                const heuteFormatiert = heute.toLocaleDateString("de-DE", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric"
                });


                const morgen = new Date();
                morgen.setDate(morgen.getDate() + 1);
                const morgenFormatiert = morgen.toLocaleDateString("de-DE", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric"
                });


                console.log("Morgen:", morgen);
                //abfuhrTermine["Bioabfall"] = [];

                Object.entries(abfuhrTermine).forEach(([muellart, termine]) => {

                    if (termine.length === 0) {
                        return;
                    }
                    //localStorage.setItem("abfuhrTermine", JSON.stringify(abfuhrTermine));
                    const abfuhrDatum = termine[0].slice(-10);

                    if (abfuhrDatum === heuteFormatiert) {
                        console.log(`HEUTE ist ${muellart}-Abfuhr!`);
                        hinweiseAnzeige.textContent += `\n🔔 HEUTE ist ${muellart}-Abfuhr!`;
                    }


                    if (abfuhrDatum === morgenFormatiert) {
                        console.log(`MORGEN ist ${muellart}-Abfuhr!`);
                        hinweiseAnzeige.textContent += `\n🔔 MORGEN ist ${muellart}-Abfuhr!`;
                    }


                    const erinnerungsId = `${muellart}_${abfuhrDatum}`;
                    const bereitsErinnert = localStorage.getItem(erinnerungsId);
                    console.log("Erinnerungs-ID:", erinnerungsId);
                    console.log("Bereits erinnert:", bereitsErinnert);
                    console.log(`Nächster Termin für ${muellart}:`, abfuhrDatum);
                    if (abfuhrDatum === morgenFormatiert && bereitsErinnert !== "true") {
                        new Notification("Müllkalender", {
                            body: `Morgen ist ${muellart}-Abfuhr!`

                        });
                        localStorage.setItem(erinnerungsId, "true");
                    }
                });

                //localStorage.removeItem("Restabfall_23.11.2026")

                // console.log("Nächster Bioabfall:", abfuhrTermine["Bioabfall"][0]);


            })
            .catch(error => {
                console.error("Fehler beim Laden der Abfuhrtermine:", error);
                alert("Die Abfuhrtermine konnten nicht geladen werden.");
            });
    }

});