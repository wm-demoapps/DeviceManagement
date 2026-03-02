/*
 * This method is used to override the required i18n labels.
 */
Prefab.setI18N = function (labelNameValuePair) {
    debugger
    labelNameValuePair.forEach(function (item) {
        Prefab.App.getDependency('i18nService').prefabLocale.get('QODBoosterV2')[item.key] = item.value;


    })

};
Prefab.ErrorMessage = '';
Prefab.SuccessMessage = '';
/*


/*
 * This method is used to set the values for uplink and downlink ranges.
 */
Prefab.setuplinkdownlinkDataset = function (uplinkdownlinkdata) {
    Prefab.Variables.stvQodSizes.dataSet = uplinkdownlinkdata;

};

/*
 * This Method is used to set the default uplink and downlink speed
 */
Prefab.setDefalutValues = function (uplinkdownlinkspped) {
    if (Prefab.defaultuplinkspeed != undefined && Prefab.defaultuplinkspeed != null && Prefab.defaultuplinkspeed != '') {
        Prefab.Widgets.qod_uplink_switch.datavalue = Prefab.defaultuplinkspeed;
    }
    else {
        Prefab.Widgets.qod_uplink_switch.datavalue = Prefab.Variables.stvQodSizes.dataSet[0].value;
    }
    if (Prefab.defaultdownlinkspeed != undefined && Prefab.defaultdownlinkspeed != null && Prefab.defaultdownlinkspeed != '') {
        Prefab.Widgets.Qod_downlink_speed.datavalue = Prefab.defaultdownlinkspeed;
    }
    else {
        Prefab.Widgets.Qod_downlink_speed.datavalue = Prefab.Variables.stvQodSizes.dataSet[0].value;
    }
    if (Prefab.showtiomeselection) {
        if (Prefab.durationtimedata != undefined && Prefab.durationtimedata != null && Prefab.durationtimedata != '') {
            Prefab.Variables.stvTimeValues.dataSet = JSON.parse(Prefab.durationtimedata);
        }
    }

};

/*
 * this methos preapres the request body for QOD.
 */
Prefab.PrepareRequestBody = function (request) {
    var QosProfile = Prefab.prepareQosProfileName();
    var duration = Prefab.prepareDuration();
    if (Prefab.Viewport.isMobileType != true) {
        Prefab.Variables.wsCreateQODVariable.dataBinding.RequestBody.duration = duration;
        Prefab.Variables.wsCreateQODVariable.dataBinding.RequestBody.qosProfile = QosProfile;
        Prefab.Variables.wsPostQOD.dataBinding.RequestBody.duration = duration;
        Prefab.Variables.wsPostQOD.dataBinding.RequestBody.qosProfile = QosProfile;
        Prefab.Variables.wsCreateQODVariable.dataSet.qosProfile = QosProfile;
        Prefab.Variables.wsCreateQODVariable.dataSet.duration = duration;
        Prefab.Variables.wsPostQOD.dataSet.qosProfile = QosProfile;
        Prefab.Variables.wsPostQOD.dataSet.duration = duration;
    }
    else {
        debugger;
        if (Prefab.Variables.wsPostQOD.dataSet.RequestBody != undefined) {
            Prefab.Variables.wsCreateQODVariable.dataSet.RequestBody.duration = duration;
            Prefab.Variables.wsCreateQODVariable.dataSet.RequestBody.qosProfile = QosProfile;

            Prefab.Variables.wsPostQOD.dataSet.RequestBody.duration = duration;
            Prefab.Variables.wsPostQOD.dataSet.RequestBody.qosProfile = QosProfile;
        }
        else {
            Prefab.Variables.wsCreateQODVariable.dataBinding.RequestBody.duration = duration;
            Prefab.Variables.wsCreateQODVariable.dataBinding.RequestBody.qosProfile = QosProfile;
            Prefab.Variables.wsPostQOD.dataBinding.RequestBody.duration = duration;
            Prefab.Variables.wsPostQOD.dataBinding.RequestBody.qosProfile = QosProfile;
            Prefab.Variables.wsCreateQODVariable.dataSet.qosProfile = QosProfile;
            Prefab.Variables.wsCreateQODVariable.dataSet.duration = duration;
            Prefab.Variables.wsPostQOD.dataSet.qosProfile = QosProfile;
            Prefab.Variables.wsPostQOD.dataSet.duration = duration;
        }

    }

    if (Prefab.isnac) {
        Prefab.Variables.wsCreateQODVariable.invoke();
    }

    else {
        Prefab.Variables.wsPostQOD.invoke();
    }

};
Prefab.prepareQosProfileName = function () {

    if (Prefab.progressbarview == undefined || !Prefab.progressbarview) {
        return 'downlink' + '_' + Prefab.Widgets.Qod_downlink_speed.datavalue + '_' + 'uplink' + '_' + Prefab.Widgets.qod_uplink_switch.datavalue;
    } else {
        return 'downlink' + '_' + Prefab.selecteddownlink + '_' + 'uplink' + '_' + Prefab.selecteduplink;
    }

}
Prefab.prepareDuration = function () {

    if (Prefab.progressbarview == undefined || !Prefab.progressbarview) {
        // if (Prefab.showtiomeselection) {
        //     return Prefab.Widgets.qodDurationTImeSelection.datavalue;
        // } else {
        //     return parseInt(Prefab.Widgets.DurationCustomMintes.datavalue) + parseInt(Prefab.Widgets.DurationCustomHours.datavalue);
        // }
        if (Prefab.Widgets.qodDurationTImeSelection.displayValue == 'Custom') {
            return parseInt(Prefab.Widgets.DurationCustomMintes.datavalue != undefined ? Prefab.Widgets.DurationCustomMintes.datavalue : '0') + parseInt(Prefab.Widgets.DurationCustomHours.datavalue != undefined ? Prefab.Widgets.DurationCustomHours.datavalue : 0);
        }
        else {
            return Prefab.Widgets.qodDurationTImeSelection.datavalue;
        }
    }
    else {
        return Prefab.selectedduration;
    }
}
Prefab.wsCreateQODVariableonBeforeUpdate = function (variable, inputData, options) {

    //inputData.qosProfile = Prefab.prepareQosProfileName;
    Prefab.beforeUpdate(variable, inputData, options);
};
Prefab.boostQODClick = function ($event, widget) {

    if (Prefab.progressbarview == undefined || !Prefab.progressbarview) {
        Prefab.selecteddownlink = Prefab.Widgets.Qod_downlink_speed.datavalue;
        Prefab.selecteduplink = Prefab.Widgets.qod_uplink_switch.datavalue;
        Prefab.selectedduration = Prefab.prepareDuration();
    }

    Prefab.PrepareRequestBody();


};
/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/*
 * This function will be invoked when any of this prefab's property is changed
 * @key: property name
 * @newVal: new value of the property
 * @oldVal: old value of the property
 */
Prefab.onPropertyChange = function (key, newVal, oldVal) {
    /*
    switch (key) {
        case "prop1":
            // do something with newVal for property 'prop1'
            break;
        case "prop2":
            // do something with newVal for property 'prop2'
            break;
    }
    */
};
Prefab.onReady = function () {
    // this method will be triggered post initialization of the prefab.

    //Prefab.setuplinkdownlinkDataset(JSON.parse(Prefab.qodsize));
    //Prefab.setDefalutValues();
}; Prefab.wsCreateQODVariableonSuccess = function (variable, data) {
    var selecteduplinkrange = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.value === Prefab.selecteduplink)[0];
    var selecteddownlinkrange = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.value === Prefab.selecteddownlink)[0];
    Prefab.SuccessMessage = Prefab.devicename + ' has been boosted with ' + selecteduplinkrange.displayName + ' uplink and ' + selecteddownlinkrange.displayName + ' downlink for ' + Prefab.selectedduration + ' minutes.'
    //Prefab.Widgets.successDialog.open();
    Prefab.onApisuccess(data);
    Prefab.BoostQodDisabled = true;
};
Prefab.wsCreateQODVariableonError = function (variable, data) {

    Prefab.ErrorMessage = data;
    // Prefab.Widgets.errordialog.open();
    Prefab.onApierror(data);
}; Prefab.wsPostQODonSuccess = function (variable, data) {
    debugger;
    var selecteduplinkrange = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.value === Prefab.selecteduplink)[0];
    var selecteddownlinkrange = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.value === Prefab.selecteddownlink)[0];
    Prefab.SuccessMessage = Prefab.devicename + ' has been boosted with ' + selecteduplinkrange.displayName + ' uplink and ' + selecteddownlinkrange.displayName + ' downlink for ' + Prefab.selectedduration + ' minutes.'
    // Prefab.Widgets.successDialog.open();
    Prefab.onApisuccess(Prefab.SuccessMessage);
    Prefab.BoostQodDisabled = true;

}; Prefab.wsPostQODonError = function (variable, data) {
    Prefab.ErrorMessage = data;
    //  Prefab.Widgets.errordialog.open();
    Prefab.onApierror(data);
};
Prefab.beforeUpdate = function (variable, inputData, options) {
    if (Prefab.progressbarview) {
        var selecteduplinkslider = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.slidervalue === Prefab.selecteduplink)[0];
        var selecteddownlinkslider = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.slidervalue === Prefab.selecteddownlink)[0];
        Prefab.selecteduplink = selecteduplinkslider.value;
        Prefab.selecteddownlink = selecteddownlinkslider.value;
    }

    if (Prefab.Viewport.isMobileType == true) {
        if (variable.dataSet.RequestBody != undefined) {
            if (isNaN(variable.dataSet.RequestBody.duration) || variable.dataSet.RequestBody.duration == 0) {
                Prefab.Widgets.label14.show = true;
                return false;
            }
            else if (Prefab.Viewport.isMobileType == true) {
                inputData.RequestBody = variable.dataSet.RequestBody;
                options.RequestBody = variable.dataSet.RequestBody;
            }
        }
        else {
            return true;
        }
    }
};
Prefab.wsPostQODonBeforeUpdate = function (variable, inputData, options) {
    // if (Prefab.progressbarview) {
    //     var selecteduplinkslider = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.slidervalue === Prefab.selecteduplink)[0];
    //     var selecteddownlinkslider = Prefab.Variables.stvQodSizes.dataSet.filter(item => item.slidervalue === Prefab.selecteddownlink)[0];
    //     Prefab.selecteduplink = selecteduplinkslider.value;
    //     Prefab.selecteddownlink = selecteddownlinkslider.value;
    // }

    // if (Prefab.Viewport.isMobileType == true) {
    //     if (Prefab.Variables.wsPostQOD.dataSet.RequestBody != undefined) {
    //         if (isNaN(Prefab.Variables.wsPostQOD.dataSet.RequestBody.duration) || Prefab.Variables.wsPostQOD.dataSet.RequestBody.duration == 0) {
    //             Prefab.Widgets.label14.show = true;
    //             return false;
    //         }
    //         else if (Prefab.Viewport.isMobileType == true) {
    //             inputData.RequestBody = Prefab.Variables.wsCreateQODVariable.dataSet.RequestBody;
    //             options.RequestBody = Prefab.Variables.wsCreateQODVariable.dataSet.RequestBody;
    //         }
    //     }
    //     else {
    //         return true;
    //     }
    // }
    Prefab.beforeUpdate(variable, inputData, options);
}; Prefab.wsPostQODonResult = function (variable, data) {

};
Prefab.QODSuccessButtonClick = function ($event, widget) {
    // Prefab.Widgets.successDialog.close();
    Prefab.onAlertclose();



};
Prefab.QODSuccessButtonTap = function ($event, widget) {
    // Prefab.Widgets.successDialog.close();
    Prefab.onAlertclose();


};
Prefab.button8Tap = function ($event, widget) {
    Prefab.onAlertclose();
};
Prefab.custom_buttonClick = function ($event, widget) {
    Prefab.Widgets.qodDurationTImeSelection.disabled = true;
};
Prefab.qodDurationTImeSelectionChange = function ($event, widget, newVal, oldVal) {

    Prefab.viewport = Prefab.Viewport.isMobileType == true ? 'Mobile' : 'Web';
    if (Prefab.viewport == 'Mobile') {
        if (newVal == '0') {
            Prefab.showcustom = true;
        }
        else {
            Prefab.showcustom = false;
            Prefab.Widgets.label14.show = false;
        }
    }
    else {
        if (widget.displayValue == 'Custom') {
            Prefab.showcustom = true;
        }
        else {
            Prefab.showcustom = false;
            Prefab.Widgets.label14.show = false;
        }
    }
};
Prefab.DurationCustomHoursChange = function ($event, widget, newVal, oldVal) {
    Prefab.Widgets.label14.show = false;
};
Prefab.DurationCustomMintesChange = function ($event, widget, newVal, oldVal) {
    Prefab.Widgets.label14.show = false;
};
