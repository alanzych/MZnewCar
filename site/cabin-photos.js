/* Official photography. The angle and year/trim credit describe each image, not the listing. */
(() => {
  const corolla = 'https://www.toyota.ca/en/vehicles/corolla/overview/';
  const mazda = 'https://www.mazda.ca/en/vehicles/mazda3-sport/';
  const subaru = 'https://www.subaru.ca/WebPage.aspx?WebPageID=26307&WebSiteID=282';
  const taos = 'https://www.vw.ca/en/models/new-vehicles/2027-taos.html';
  const prius = 'https://www.toyota.ca/en/vehicles/prius/overview/';
  const kicks = 'https://www.nissan.ca/vehicles/crossovers-suvs/2027-kicks.html';

  function photos(source, rows) {
    return rows.map(([file, angle, title, alt, detail, credit, sourceOverride]) => ({
      file: file + '.jpg', angle, title, alt, detail, credit, source: sourceOverride || source
    }));
  }

  window.carCabinPhotos = {
    corolla: photos(corolla, [
      ['corolla-se', 'Passenger-side angle', 'A-pillar, mirror and dashboard',
        'View across the Corolla dashboard to the left A-pillar, steering wheel and side mirror.',
        'Follow the left A-pillar down to the mirror. The camera is across the cabin, so use this to locate the obstruction you’ll check from the driver’s seat.',
        'Toyota Canada · 2027 Corolla Hybrid SE, representative of the XSE dashboard'],
      ['corolla-xse', 'Cabin overview', 'XSE seats and centre console',
        'Front seats, centre console and open moonroof of the Corolla Hybrid XSE.',
        'See how the driver’s seat sits next to the console and door. Check entry and the upper end of the seat-height adjustment in person.',
        'Toyota Canada · 2027 Corolla Hybrid XSE AWD'],
      ['corolla-cockpit', 'Side view of the driver', 'Seat, wheel and windshield',
        'Driver seated in profile with the steering wheel and windshield pillar visible.',
        'Shows the relationship between the driver, wheel and windshield. The driver’s eye height and seat setting in the photo may differ from yours.',
        'Toyota Canada · 2027 Corolla Hybrid SE, representative cabin']
    ]),
    mazda: photos(mazda, [
      ['mazda-tech1', 'Passenger-side angle', 'Wheel, dash and windshield base',
        'Steering wheel and low Mazda3 Sport dashboard viewed across the front cabin.',
        'Compare the dash height with the top of the wheel. During the sit-in, look out past the left mirror and check around the pillar.',
        'Mazda Canada · 2027 Mazda3 Sport, representative trim'],
      ['mazda-design2', 'Cabin overview', 'Front seating and side glass',
        'Cutaway of the Mazda3 Sport with the seats, steering wheel and side glazing visible.',
        'A useful overview of where the front seat and side glass sit. The cutaway is a manufacturer layout image.',
        'Mazda Canada · 2027 Mazda3 Sport, representative trim'],
      ['mazda-design4', 'Exterior reference', 'Rear-quarter window and pillar',
        'Rear three-quarter view of a red Mazda3 Sport showing the side glass and rear pillar.',
        'Locate the small rear-quarter window from outside, then check what you can see during a shoulder check from your driving position.',
        'Mazda Canada · 2027 Mazda3 Sport, representative trim']
    ]),
    subaru: photos(subaru, [
      ['subaru-cabin', 'Passenger-side angle', 'A-pillar, mirror and front cabin',
        'Subaru dashboard, steering wheel, left A-pillar and side mirror photographed across the front cabin.',
        'The pillar and mirror are both visible. Check how much of the gap remains when the driver’s seat is adjusted for you.',
        'Subaru Canada · 2026 Impreza RS, representative prior year'],
      ['subaru-entry', 'Exterior reference', 'Door opening and side glass',
        'Front side view of a red Subaru Impreza RS showing the front door and window outlines.',
        'Shows the roofline and window shape beside the front door. Check sill height and clearance around the seat during entry.',
        'Subaru Canada · 2026 Impreza RS, representative prior year']
    ]),
    taos: photos(taos, [
      ['taos-driver', 'Near-driver perspective', 'A-pillar, mirror and view over the wheel',
        'Taos wheel with the left A-pillar, mirror, digital gauges and windshield visible.',
        'A useful view of the pillar and mirror from near the driver’s position. Repeat it at your own seat height, with a look over the hood.',
        'Volkswagen Canada · 2027 Taos, representative trim'],
      ['taos-entry', 'Exterior with doors open', 'Front door openings and pillar rake',
        'Front view of the Taos with both front doors open.',
        'Use the door openings to get oriented before checking the actual step-in and seat height.',
        'Volkswagen Canada · 2027 Taos, representative trim'],
      ['taos-console', 'Cabin detail', 'Centre console and controls',
        'Close view of the Taos gear selector, climate controls and centre console.',
        'Check whether the console gives you enough room at the driving position you prefer.',
        'Volkswagen Canada · 2027 Taos, representative trim']
    ]),
    prius: photos(prius, [
      ['prius-cockpit', 'Centred cabin angle', 'A-pillar, gauge cluster and windshield',
        'Prius wheel, forward-set instrument cluster, left A-pillar and a street through the windshield.',
        'The forward-set cluster sits above the wheel in this photo. Set the wheel and seat for pedal reach, then check whether you can see the entire cluster.',
        'Toyota Canada · 2027 Prius, representative cabin'],
      ['prius-seat', 'Passenger-side angle', 'Front seats and roofline',
        'Prius front seats and roof observed from the passenger-side opening.',
        'Use this angle to see the low roofline and seat shape. Check head clearance entering and exiting.',
        'Toyota Canada · 2027 Prius, representative cabin']
    ]),
    kicks: photos(kicks, [
      ['kicks-cockpit', 'Passenger-side angle', 'A-pillar, mirror and dashboard',
        'Nissan Kicks front cabin with steering wheel, dash, side window and side mirror.',
        'Locate the mirror and windshield corner. The high camera angle gives a cabin overview.',
        'Nissan Canada · 2027 Kicks, representative trim'],
      ['kicks-entry', 'Above the driver', 'Seat and controls from the side',
        'A seated driver seen from above the Kicks cabin beside the steering wheel and centre screen.',
        'Shows room around the seat and console. Keep the six-way manual seat in mind when reviewing the Kicks.',
        'Nissan Canada · 2027 Kicks, representative trim']
    ])
  };
})();
