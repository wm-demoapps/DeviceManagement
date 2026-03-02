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

const {
    qosprofiles,
    QoSUplinkProfile,
    QoSDownlinkProfile,
} = require('../../../assets/resources/scripts/qosprofiles');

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
    debugger
    // if (Prefab.sessionid != undefined && Prefab.sessionid != "" && Prefab.sessionid != null) {
    //     Prefab.Variables.wsGetSessionById.invoke();
    // }
    // else {
    //     Prefab.Variables.wsGetSession.invoke();
    // }

    if (Prefab.configurationdeatails) {
        Prefab.Variables.stvConfigurationVariable.dataSet =
            Prefab.configurationdeatails;
    }
    if (Prefab.assetappdetails) {
        Prefab.Variables.stvassetappdetailsVariable.dataSet =
            Prefab.assetappdetails;
    }
    if (Prefab.nacspecificdetails) {
        Prefab.Variables.stvRequestDetails.dataSet = Prefab.nacspecificdetails;
    }
    debugger;
    if (Prefab.Variables.stvConfigurationVariable.dataSet.isNac) {
        Prefab.Variables.wsRetriveSessionsNac.invoke();
    } else {
        Prefab.Variables.wsRetrieveSessions.invoke();
    }
    //Prefab.Variables.wsRetrieveSessions.invoke();
};
Prefab.renderDownlink = function (props) {
    const React = require('react');
    var downLink = props.downlinkspeed;
    var icon = props.icon;
    var headerShow = props.headershow;
    var header = props.headertitle;
    //var speed = props.speed;
    var arrayindex = Prefab.Variables.stvQOSSizes.dataSet.findIndex(
        function (item) {
            return item.dataValue.toUpperCase() == Prefab.downlinkspeed.toUpperCase();
        }
    );
    let upAndDownLink = true;
    if (Prefab.Variables.stvConfigurationVariable.dataSet.showuplink && Prefab.Variables.stvConfigurationVariable.dataSet.showdownlink) {
        upAndDownLink = true

    } else {
        upAndDownLink = false

    }
    debugger;
    var speed = Prefab.Variables.stvQOSSizes.dataSet[arrayindex].name;
    return React.createElement(QoSDownlinkProfile, {
        downLink,
        headerShow,
        header,
        speed,
        icon,
        upAndDownLink
    });
};
Prefab.rederuplink = function (props) {
    debugger
    const React = require('react');

    var upLink = props.uplinkspeed;
    var icon = props.icon;
    var headerShow = props.headershow;
    var header = props.headertitle;
    //var speed = props.speed;
    var arrayindex = Prefab.Variables.stvQOSSizes.dataSet.findIndex(
        function (item) {
            return item.dataValue.toUpperCase() == Prefab.uplinkspeed.toUpperCase();
        }
    );
    let upAndDownLink = true;
    if (Prefab.Variables.stvConfigurationVariable.dataSet.showuplink && Prefab.Variables.stvConfigurationVariable.dataSet.showdownlink) {
        upAndDownLink = true

    } else {
        upAndDownLink = false

    }
    Prefab.Variables.stvConfigurationVariable.dataSet.showuplink
    var speed = Prefab.Variables.stvQOSSizes.dataSet[arrayindex].name;
    return React.createElement(QoSUplinkProfile, {
        upLink,
        headerShow,
        header,
        speed,
        icon,
        upAndDownLink
    });
};
Prefab.renderItem = function (props) {
    console.log(props);
    const React = require('react');
    var downLink = props.downlinkspeed;
    var upLink = props.uplinkspeed;
    var showdownlink = Prefab.Variables.stvConfigurationVariable.dataSet.showdownlink;
    var showuplink = Prefab.Variables.stvConfigurationVariable.dataSet.showuplink;

    return React.createElement(qosprofiles, {
        downLink,
        upLink,
        showdownlink,
        showuplink,
    });
};

/*
 * This Method used to set the header labels
 */
Prefab.setI18n = function (labelNameValuePair) {
    labelNameValuePair.forEach(function (item) {
        Prefab.App.getDependency('i18nService').prefabLocale.get('QoS_Profiles')[
            item.key
        ] = item.value;
    });
};
Prefab.wsRetrieveSessionsonSuccess = function (variable, data) {
    Prefab.setSpeedometerValues(variable, data);
    Prefab.onApisuccess();

}; Prefab.wsRetriveSessionsNaconBeforeUpdate = function (variable, inputData, options) {
    debugger;
    inputData.JsonNode.device.phoneNumber = Prefab.Variables.stvRequestDetails.dataSet.device.phoneNumber;
    inputData.JsonNode.device.ipv4Address.publicAddress = Prefab.Variables.stvRequestDetails.dataSet.device.ipv4Address.publicAddress;

}; Prefab.wsRetriveSessionsNaconSuccess = function (variable, data) {
    Prefab.setSpeedometerValues(variable, data);
    Prefab.onApisuccess();

}; Prefab.wsRetriveSessionsNaconError = function (variable, data) {
    Prefab.onApierror();

};
Prefab.setSpeedometerValues = function (variable, data) {
    debugger;
    if (data.data.length > 0) {

        Prefab.downlinkspeed = data.data[0].qosProfile.split('_')[1];
        Prefab.uplinkspeed = data.data[0].qosProfile.split('_')[3];
    }
    else {
        Prefab.downlinkspeed = 'N'
        Prefab.uplinkspeed = 'N'
    }
    if (
        Prefab.Widgets.uplinkCustom &&
        Prefab.Variables.stvConfigurationVariable.dataSet.showuplink
    ) {
        // var arrayindex = Prefab.Variables.stvQOSSizes.dataSet.findIndex(
        //     function (item) {
        //         return item.dataValue.toUpperCase() == Prefab.uplinkspeed;
        //     }
        // );
        // Prefab.Widgets.uplinkCustom.props.speed =
        //     Prefab.Variables.stvQOSSizes.dataSet[arrayindex].name;

        // var arrayindex = Prefab.Variables.stvQOSSizes.dataSet.findIndex(item =>
        //     item.dataValue.toUpperCase() === Prefab.uplinkspeed?.toUpperCase()
        // );

        // Prefab.Variables.stvuplinkSpeed.dataSet =
        //     (arrayindex !== -1) ? Prefab.Variables.stvQOSSizes.dataSet[arrayindex].name : "small";

        Prefab.Variables.stvuplinkSpeed.dataSet =
            Prefab.Variables.stvQOSSizes.dataSet.find(item =>
                item.dataValue.toUpperCase() === Prefab.uplinkspeed.toUpperCase()
            )?.name || "small";

        Prefab.Widgets.uplinkCustom.props.speed = (Prefab.Variables.stvQOSSizes.dataSet.find(item => item.dataValue.toUpperCase() === Prefab.uplinkspeed.toUpperCase())?.name) || "medium";

        Prefab.Widgets.uplinkCustom.props.headertitle =
            Prefab.Variables.stvConfigurationVariable.dataSet.uplinkheadertitle;
        Prefab.Widgets.uplinkCustom.props.headerShow =
            Prefab.Variables.stvConfigurationVariable.dataSet.uplinkheaderShow;
        Prefab.Widgets.uplinkCustom.props.icon =
            Prefab.Variables.stvConfigurationVariable.dataSet.uplinkicon;
        Prefab.Widgets.uplinkCustom.props.upLink =
            Prefab.uplinkspeed;
        Prefab.Widgets.uplinkCustom.renderview = Prefab.rederuplink;

    }
    if (
        Prefab.Widgets.downlinkCustom &&
        Prefab.Variables.stvConfigurationVariable.dataSet.showdownlink
    ) {
        // var arrayindex = Prefab.Variables.stvQOSSizes.dataSet.findIndex(
        //     function (item) {
        //         return item.dataValue.toUpperCase() == Prefab.downlinkspeed;
        //     }
        // );
        // Prefab.Widgets.downlinkCustom.props.speed =
        //     Prefab.Variables.stvQOSSizes.dataSet[arrayindex].name;
        Prefab.Variables.stvdownlinkSpeed.dataSet =
            Prefab.Variables.stvQOSSizes.dataSet.find(item =>
                item.dataValue.toUpperCase() === Prefab.downlinkspeed.toUpperCase()
            )?.name || "small";
        Prefab.Widgets.downlinkCustom.props.headertitle =
            Prefab.Variables.stvConfigurationVariable.dataSet.downlinkheadertitle;
        Prefab.Widgets.downlinkCustom.props.headerShow =
            Prefab.Variables.stvConfigurationVariable.dataSet.downlinkheadershow;
        Prefab.Widgets.downlinkCustom.props.icon =
            Prefab.Variables.stvConfigurationVariable.dataSet.downlinkicon;
        Prefab.Widgets.downlinkCustom.props.downLink =
            Prefab.downlinkspeed;
        Prefab.Widgets.downlinkCustom.renderview = Prefab.renderDownlink;
    }

};
Prefab.wsRetrieveSessionsonError = function (variable, data) {

}; Prefab.wsRetrieveSessionsonBeforeUpdate = function (variable, inputData, options) {
    inputData.JsonNode.device.phoneNumber = Prefab.Variables.stvRequestDetails.dataSet.device.phoneNumber;
    inputData.JsonNode.device.ipv4Address.publicAddress = Prefab.Variables.stvRequestDetails.dataSet.device.ipv4Address.publicAddress;

};
