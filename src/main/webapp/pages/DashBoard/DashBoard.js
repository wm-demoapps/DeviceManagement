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
    Page.Variables.dbGetAllDeviceCategories.invoke();
    Page.Variables.DBGetDevices.invoke();
    Page.isCategoryAlertsClick = false;
}; Page.dbGetAllDeviceCategoriesonBeforeDatasetReady = function (variable, data) {
    data.forEach(DBDeviceCategory => {
        DBDeviceCategory.colorClass = Page.Variables.stvDeviceCatagories.dataSet.find(stvDeviceCategory => stvDeviceCategory.name === DBDeviceCategory.name).class + '-icon';

    });
}; Page.DBGetDevicesonSuccess = function (variable, data) {
    if (data) {
        var requestBodyData = {
            "deviceList": data
        };
        // Set the RequestBody input for the wsGetdeviceAggregator variable
        Page.Variables.wsGetdeviceAggregator.setInput({
            "RequestBody": requestBodyData
        });

        // Invoke the variable to make the API call with the new RequestBody
        Page.Variables.wsGetdeviceAggregator.invoke();
    }
}; Page.wsGetdeviceAggregatoronSuccess = function (variable, data) {
    App.Variables.stvDeviceList.setData(data.data);
    data.data.totalCategoryConnectedDevices.forEach(WSDeviceCategory => {

        const CategoryColor = Page.Variables.stvDeviceCatagories.dataSet.find(stvDeviceCategory => stvDeviceCategory.name === WSDeviceCategory.categoryName);
        WSDeviceCategory.colorClass = CategoryColor.class;
        WSDeviceCategory.progressType = CategoryColor.progressType;
    });

    // Update aggregator data with alerts counts 
    const alertCountMap = new Map();
    Page.Variables.svGetAlertsAllCategories.dataSet.forEach(alert => {
        const matchingDevice = App.Variables.stvDeviceList.dataSet.deviceResponseList.find(device => device.device.deviceId === alert.deviceId);
        if (matchingDevice) {
            const categoryId = matchingDevice.device.categoryId;
            alertCountMap.set(categoryId, (alertCountMap.get(categoryId) || 0) + 1);
        }
    });

    // Update totalCategoryConnectedDevices with alert count
    App.Variables.stvDeviceList.dataSet.totalCategoryConnectedDevices.forEach(category => {
        category.alertCount = alertCountMap.get(category.categoryId) || 0;
    });

    // Compute total alerts from all categories
    Page.totalAlerts = App.Variables.stvDeviceList.dataSet.totalCategoryConnectedDevices.reduce((sum, category) => sum + (category.alertCount || 0), 0);
}; Page.svGetAlertsAllCategoriesonSuccess = function (variable, data) {
    App.Variables.stvAlertsAllCategories.dataSet = data;
};
