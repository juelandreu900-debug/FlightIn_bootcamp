sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'flightjn',
            componentId: 'zr_flight_det_jnObjectPage',
            contextPath: '/FlightJN/_flightdetailsJN'
        },
        CustomPageDefinitions
    );
});