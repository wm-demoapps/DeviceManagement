/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/* perform any action on widgets/variables within this block */
Partial.uplinkDefaultvalue;
Partial.dowmlinkDefaultvalue;
Partial;
Partial.onReady = function () {
    debugger;
    Partial.Variables.stvTimeOptions.dataSet = Partial.pageParams.timeselection;
    Partial.Variables.stvQODDurationHours.dataSet = Partial.pageParams.durationhoursdata;
    Partial.Variables.stvQODDurationMinutes.dataSet = Partial.pageParams.durationminutesdata;
    Partial.Widgets.minutesSelect.disabled = false;
    Partial.Widgets.select2.disabled = false;

    /*
     * variables can be accessed through 'Partial.Variables' property here
     * e.g. to get dataSet in a staticVariable named 'loggedInUser' use following script
     * Partial.Variables.loggedInUser.getData()
     *
     * widgets can be accessed through 'Partial.Widgets' property here
     * e.g. to get value of text widget named 'username' use following script
     * 'Partial.Widgets.username.datavalue'
     */
    if (Partial.Prefab.defaultuplinkspeed != undefined && Partial.Prefab.defaultuplinkspeed != null && Partial.Prefab.defaultuplinkspeed != '') {
        var uplinkspeed = Partial.Prefab.defaultuplinkspeed;
        var qoduplinksize = Partial.Variables.stvQODslidersizemapping.dataSet.find(item => item.size == uplinkspeed);
        Partial.uplinkDefaultvalue = qoduplinksize.dataValue;
    } else {
        Partial.uplinkDefaultvalue = 1;
    }
    if (Partial.Prefab.defaultdownlinkspeed != undefined && Partial.Prefab.defaultdownlinkspeed != null && Partial.Prefab.defaultdownlinkspeed != '') {
        var downlinkspeed = Partial.Prefab.defaultdownlinkspeed;
        var qoddownlink = Partial.Variables.stvQODslidersizemapping.dataSet.find(item => item.size == downlinkspeed);
        Partial.dowmlinkDefaultvalue = qoddownlink.dataValue;
    }
    else {
        Partial.dowmlinkDefaultvalue = 1;
    }
    Partial.Prefab.selecteduplink = Partial.uplinkDefaultvalue;
    Partial.Prefab.selecteddownlink = Partial.dowmlinkDefaultvalue;
    debugger;
    Partial.setSlider(Partial.uplinkDefaultvalue, "--slider1-bg");
    Partial.setSlider(Partial.dowmlinkDefaultvalue, "--slider2-bg");
};
Partial.slider1Change = function ($event, widget, newVal, oldVal) {
    debugger;
    var qoduplinksize = Partial.Variables.stvQODslidersizemapping.dataSet.find(item => item.dataValue == newVal);
    Partial.Prefab.selecteduplink = qoduplinksize.size;
    Partial.setSlider(newVal, "--slider1-bg");
};
Partial.slider2Change = function ($event, widget, newVal, oldVal) {
    debugger;
    var qoddownlinksize = Partial.Variables.stvQODslidersizemapping.dataSet.find(item => item.dataValue == newVal);
    Partial.Prefab.selecteddownlink = qoddownlinksize.size;
    Partial.setSlider(newVal, "--slider2-bg");
};
Partial.button10Click = function ($event, widget, item, currentItemWidgets) {
    debugger;
    if (item.Value != "0") {
        Partial.Widgets.minutesSelect.datavalue = 0;
        Partial.Widgets.select2.datavalue = 0;
        Partial.Widgets.minutesSelect.disabled = true;
        Partial.Widgets.select2.disabled = true;
    } else {
        Partial.Widgets.minutesSelect.disabled = false;
        Partial.Widgets.select2.disabled = false;
    }
    Partial.Prefab.selectedduration = item.Value;
};
Partial.boostQODClick = function ($event, widget) {
    debugger;
};
Partial.minutesSelectChange = function ($event, widget, newVal, oldVal) {


    if (Partial.Widgets.select2.datavalue != undefined) {
        Partial.Prefab.selectedduration = parseInt(Partial.Widgets.select2.datavalue) + parseInt(newVal);
    } else {
        Partial.Prefab.selectedduration = newVal;
    }
};
Partial.select2Change = function ($event, widget, newVal, oldVal) {
    if (Partial.Widgets.minutesSelect.datavalue != undefined) {
        Partial.Prefab.selectedduration = parseInt(Partial.Widgets.minutesSelect.datavalue) + parseInt(newVal);
    }
    else {
        Partial.Prefab.selectedduration = newVal;
    }
};
Partial.stvTimeOptionsList1Reorder = function ($event, $data, $changedItem) {
    Partial.Widgets.minutesSelect.disabled = false;
    Partial.Widgets.select2.disabled = false;
};
// Partial.setGrading = function (value, cssVariable) {
//     debugger;
//     let color = "#E5E7EB"; // default color for 0

//     if (value === 1) {
//         color = "linear-gradient(90deg, #54D292 0%, #1f69f6 100%)";
//     } else if (value === 2) {
//         color = "linear-gradient(90deg, #54D292 0%, #1f69f6 50%, #115be7 100%)";
//     } else if (value === 3) {
//         color = "linear-gradient(90deg, #54D292 0%, #1f69f6 33%, #115be7 66%, #C75FED 100%)";
//     }
//     document.documentElement.style.setProperty(cssVariable, color);
//     //     let color = value == 1 ? "linear-gradient(90deg, #54D292 0%, #1f69f6 100%)" : value == 2 ? "linear-gradient(90deg, #54D292 0%, #1f69f6 50%, #115be7 100%)" : value == 3 ? "linear-gradient(90deg, #54D292 0%, #1f69f6 33%, #115be7 66%, #C75FED 100%)" : "#E5E7EB";
//     //     document.documentElement.style.setProperty(cssVariable, color);
//     // }
//     // Partial.setSlider = function (profile, cssVariable) {
//     //     switch (profile) {
//     //         case 0: document.documentElement.style.setProperty(cssVariable, "#E5E7EB");
//     //             break;
//     //         case 1: document.documentElement.style.setProperty(cssVariable, "linear-gradient(90deg, #54D292 0%, #1f69f6 100%)");
//     //             break;
//     //         case 2: document.documentElement.style.setProperty(cssVariable, "linear-gradient(90deg, #54D292 0%, #1f69f6 50%, #115be7 100%)");
//     //             break;
//     //         case 3: document.documentElement.style.setProperty(cssVariable, "linear-gradient(90deg, #54D292 0%, #1f69f6 33%, #115be7 66%, #C75FED 100%)");
//     //             break;
//     //     }
// }
Partial.setSlider = function (value, cssVariable) {
    debugger
    const max = 3; // Your slider's max value
    const percent = (value / max) * 100;

    // Build a gradient that fills only up to the slider thumb
    // Define color stops based on value
    let gradient = '';
    if (value === 0 || value === "0") {
        // gradient = 'linear-gradient(90deg, #E5E7EB 0%, #E5E7EB 100%)';
        gradient = '#E5E7EB';
    } else if (value === 1 || value === "1") {
        gradient = `linear-gradient(90deg, #E5E7EB 0%, #D2AAEF ${percent}%, transparent ${percent}%)`;
    } else if (value === 2 || value === "2") {
        gradient = `linear-gradient(90deg, #E5E7EB 0%, #D2AAEF 50%, #C599F0 ${percent}%, transparent ${percent}%)`;
    } else if (value === 3 || value === "3") {
        gradient = `linear-gradient(90deg, #E5E7EB 0%, #D2AAEF 33%, #C599F0 66%, #B072EA ${percent}%, transparent ${percent}%)`;
    }

    document.documentElement.style.setProperty(cssVariable, gradient);
};
