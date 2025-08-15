sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sapips/training/jsonbinding/model/formatter"
 
], (Controller, JSONModel, formatter) => {
    "use strict";
 
    return Controller.extend("sapips.training.jsonbinding.controller.JSONBinding", {
        formatter:formatter,
        onInit() {
            let oEmployeeData = {
                Eid:"jerome.a.arroyo",
                Enabled:true,
                Address:{
                    Street:"Huey 17",
                    City:"Parañaque",
                    Zip:"1701",
                    Country:"Philippines"
                },
                SalesAmount:"100",
                CurrencyCode:"PHP"
            };
            let oEmployeeModel = new JSONModel();
            oEmployeeModel.setData(oEmployeeData);
            this.getView().setModel(oEmployeeModel);

            let oProductDetailListModel = new JSONModel("/model/ProductsModel.json");
            this.getView().setModel(oProductDetailListModel,"oProductDetailListModel");
        },
        onSelectProduct: function(oEvent){
            let oList = oEvent.getSource();
            let oSelectedItem = oList.getSelectedItem();
            let oContext = oSelectedItem.getBindingContext("oProductDetailListModel");

            let sPath = oContext.getPath();
            let sFormProductDetails = this.byId("form1");
            sFormProductDetails.bindElement({
                path : sPath,
                model : "oProductDetailListModel"
            });
        }
    });
});