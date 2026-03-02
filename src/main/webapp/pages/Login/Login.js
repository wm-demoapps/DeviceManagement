/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/* perform any action on widgets/variables within this block */
Page.onReady = function () {
    /*
     * variables can be accessed through 'Page.Variables' property here
     * e.g. to get dataSet in a staticVariable named 'loggedInUser' use following script
     * Page.Variables.loggedInUser.getData()
     *
     * widgets can be accessed through 'Page.Widgets' property here
     * e.g. to get value of text widget named 'username' use following script
     * 'Page.Widgets.username.datavalue'
     */
    Page.showsuccessContainer = false;
    Page.showFailedContainer = false;
};

Page.phoneNumberChange = function ($event, widget, newVal, oldVal) {
    if (newVal?.toString().length == 10) {
        Page.Widgets.continueBtn.disabled = false;
        const keyboard = require('react-native').Keyboard;
        keyboard.dismiss();
    } else {
        Page.Widgets.continueBtn.disabled = true;
    }
};
Page.continueBtnTap = function ($event, widget) {
    let phoneNum = Page.Widgets.phoneNumberForm.formWidgets.phoneNumber.datavalue
    Page.Variables.stvStepDetails.dataSet[0].request_body.phoneNumber = phoneNum;
    Page.Variables.stvStepDetails.dataSet[1].request_body.phoneNumber = phoneNum;
    Page.Variables.stvStepDetails.dataSet[2].request_body.device.phoneNumber = phoneNum;
    Page.Widgets.dialogSecureloginList.open();
};
Page.phoneNumberKeypress = function ($event, widget) {
    if (widget?.datavalue?.toString().length == 10) {
        const keyboard = require('react-native').Keyboard;
        keyboard.dismiss();
    }
};
Page.Secure_Auth1Error = function ($event, $data) {
    debugger;
    Page.showsuccessContainer = false;
    Page.showFailedContainer = true;
    Page.Widgets.containersuccess.show = false;
    Page.Widgets.containerfailed.show = true;
    Page.Widgets.label8.caption = Page.Widgets.Secure_Auth1.errormessage;
};
Page.Secure_Auth1Success = function ($event) {
    debugger
    Page.Widgets.containersuccess.show = true;
    Page.Widgets.containerfailed.show = false;
    // Page.showsuccessContainer = true;
    // Page.showFailedContainer = false;
};

Page.button3Tap = function ($event, widget) {
    Page.Widgets.dialogSecureloginList.close();
    const LocalAuthentication = require('expo-local-authentication');

    LocalAuthentication.hasHardwareAsync()
        .then(function (hasHardware) {
            if (!hasHardware) {
                Page.Widgets.dialogBiometricFailed.open();
                return;
            }

            return LocalAuthentication.isEnrolledAsync();
        })
        .then(function (isEnrolled) {
            if (isEnrolled === false) {
                Page.Widgets.dialogBiometricFailed.open();
                return;
            }

            return LocalAuthentication.authenticateAsync({
                promptMessage: 'Authenticate with biometrics',
                fallbackLabel: 'Use passcode'
            });
        })
        .then(function (result) {
            if (result && result.success) {
                Page.Widgets.dialogBiometricSuccess.open();
            } else {
                Page.Widgets.dialogBiometricFailed.open();
            }
        })
        .catch(function (error) {
            console.error('Biometric authentication error:', error);
            Page.Widgets.dialogBiometricFailed.open();
        });
};
