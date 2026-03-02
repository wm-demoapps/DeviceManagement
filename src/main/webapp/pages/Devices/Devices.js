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
    const { totalDevice, totalConnectedDevices } = App.Variables.stvDeviceList.dataSet;
    const total = +(totalDevice || 17), connected = +(totalConnectedDevices || 10), offline = total - connected;

    // Update Device label data based on status
    Page.Variables.stvListLabelData.dataSet.forEach(item => {
        if (item.name === 'all') item.dataValue = `All (${total})`;
        if (item.name === 'online') item.dataValue = `Online (${connected})`;
        if (item.name === 'offline') item.dataValue = `Offline (${offline})`;
        if (item.name === 'alerts') item.dataValue = `Alerts (${App.Variables.stvAlertsAllCategories.dataSet.length})`;
    });

    if (Page.pageParams.devicesType && Page.pageParams.devicesType === 'alerts') {
        Page.Widgets.stvListLabelDataList1.selectItem(3);
        if (Page.pageParams.categoryName) {
            var categoryIndex = Page.Widgets.stvDeviceListList1.props.dataset.findIndex(function (category) {
                return category.categoryName == Page.pageParams.categoryName;
            });
            Page.Widgets.stvDeviceListList1.selectItem(categoryIndex);
        }
    } else {
        Page.Widgets.stvListLabelDataList1.selectItem(0);
    }
}; Page.dbGetCategoriesonSuccess = function (variable, data) {
    App.Variables.stvCategories.dataSet = data;
    Page.deviceListCategories = [];
    for (var i = 0; i < App.Variables.stvCategories.dataSet.length; i++) {
        var arrayDevice = App.Variables.stvDeviceList.dataSet.deviceResponseList.filter(function (item) {
            return item.device.categoryId == App.Variables.stvCategories.dataSet[i].deviceCategoryId;
        });
        Page.deviceListCategories.push(arrayDevice);
    }
};
Page.stvListLabelDataList1Select = function (widget, $data) {
    const key = $data.dataValue.split(" ")[0].toLowerCase();
    const statusMap = {
        all: null,
        online: "CONNECTED_DATA",
        offline: "NOT_CONNECTED_DATA",
        alerts: "ALERTS_DATA"
    };

    Page.Widgets.stvDeviceListList1.deselectItem(Page.Widgets.stvDeviceListList1.getIndex(Page.Widgets.stvDeviceListList1.selectedItems));
    if (key in statusMap) {
        Page.selectedDeviceStatus = statusMap[key];
        Page.loadDeviceDataByStatus(Page.selectedDeviceStatus, null);
    }
};
Page.loadDeviceDataByStatus = function (connectivityStatusFilter, devicesList) {
    const deviceList = devicesList ? devicesList : (App.Variables.stvDeviceList.dataSet.deviceResponseList || []);
    const simplifiedData = [];

    for (let i = 0; i < deviceList.length; i++) {
        const item = deviceList[i];

        // if status was empty it will take randomly
        const status = item.statusResponse?.data?.connectivityStatus
            || (Math.random() > 0.5 ? "CONNECTED_DATA" : "NOT_CONNECTED_DATA");

        const congestionLevel = item.congestionResponse?.data?.[0]?.congestionLevel
            || (Math.random() > 0.5 ? "Medium" : "High");

        const alertDescription = App.Variables.stvAlertsAllCategories.dataSet.find(
            a => a.deviceId === item.device?.deviceId
        )?.alertDescription;

        const includeDevice =
            connectivityStatusFilter === "ALERTS_DATA"
                ? alertDescription != null
                : !connectivityStatusFilter || status === connectivityStatusFilter;

        if (includeDevice) {
            simplifiedData.push({
                deviceId: item.device?.deviceId,
                description: item.device?.description,
                brandName: item.device?.brand?.brandName,
                model: item.device?.brand?.model,
                type: item.device?.brand?.type,
                name: item.device?.deviceCategory?.name,
                connectivityStatus: status,
                congestionLevel: congestionLevel,
                address: item.address,
                networkAccessIdentifier: item.device?.networkAccessIdentifier || '',
                latitude: item.locationResponse?.data?.area?.center?.latitude || '30.25932',
                longitude: item.locationResponse?.data?.area?.center?.longitude || '-97.738222',
                radius: item.locationResponse?.data?.area?.radius || "1000",
                alertDescription: alertDescription
            });
        }
    }

    // if (!Page.Widgets[targetWidget]) {
    //     setTimeout(() => {
    //         const interval = setInterval(() => {
    //             if (Page.Widgets[targetWidget]) {
    //                 Page.Widgets[targetWidget].deviceStatusPayload(simplifiedData);
    //                 clearInterval(interval);
    //             }
    //         }, 100);
    //     }, 100);
    // } else {
    //     Page.Widgets[targetWidget].deviceStatusPayload(simplifiedData);
    // }
    App.Variables.DeviseListPartialData.dataSet = simplifiedData;

};
Page.stvDeviceListList1Select = function (widget, $data) {
    var indexlist = App.Variables.stvCategories.dataSet.findIndex(function (category) {
        return category.name == $data.categoryName;
    })
    Page.index = indexlist;
    const deviceList = Page.deviceListCategories[Page.index];

    Page.loadDeviceDataByStatus(Page.selectedDeviceStatus, deviceList);
};
