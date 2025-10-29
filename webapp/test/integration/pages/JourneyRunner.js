sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"flightjn/test/integration/pages/FlightJNList",
	"flightjn/test/integration/pages/FlightJNObjectPage",
	"flightjn/test/integration/pages/zr_flight_det_jnObjectPage"
], function (JourneyRunner, FlightJNList, FlightJNObjectPage, zr_flight_det_jnObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('flightjn') + '/test/flp.html#app-preview',
        pages: {
			onTheFlightJNList: FlightJNList,
			onTheFlightJNObjectPage: FlightJNObjectPage,
			onThezr_flight_det_jnObjectPage: zr_flight_det_jnObjectPage
        },
        async: true
    });

    return runner;
});

