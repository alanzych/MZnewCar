/* Canadian vehicle research. Feature values are [status, display text]. */
window.carResearch = {
  checked: '2026-12-13',
  vehicles: [
    {
      id: 'corolla', name: 'Corolla Hybrid', make: 'Toyota', trim: 'XSE AWD', year: 2027, body: 'Sedan', gate: 'eligible',
      dims: [4635, 1780, 1435], fuel: 5.3, specBasis: 'Manufacturer',
      msrp: 37620, price: 40576.92, priceLabel: 'Manufacturer configurator estimate',
      priceBasis: 'Toyota Build & Price snapshot. The September 2026 launch estimate was $41,108 with applicable fees. Fees and regional pricing can differ.',
      dealerCheck: 'If you want parking sensors, ask for the exact accessory part number, VIN compatibility, installed price and warranty.',
      seat: ['yes', '8-way power · 2-way adjustable lumbar'], memory: ['no', 'No factory memory'], camera: ['no', 'Backup camera only'], front: ['no', 'No factory front sensors'], rear: ['no', 'No factory rear sensors'],
      summary: 'An efficient AWD hybrid sedan with an eight-way power driver’s seat.',
      try: 'Check whether the seat rises far enough to give a comfortable view over the wheel, then check pedal reach and A-pillar sightlines in this sedan.',
      photo: ['corolla.jpg', '2027 Corolla Hybrid XSE AWD · Toyota Canada'],
      official: 'https://www.toyota.ca/en/vehicles/corolla/overview/',
      sources: [['Ontario factory equipment and dimensions · seats and safety, pp. 3–5', 'https://www.toyota.ca/content/toyota/en/vehicles/brochures.generate.summaries.series-COH.year-2027.province-ON.pdf'], ['Toyota launch pricing', 'https://media.toyota.ca/en/releases/2026/built-for-generations--toyota-corolla-celebrates-60-years-with-2.html'], ['Toyota Build & Price', 'https://www.toyota.ca/en/build-price/corolla/?year=2027']]
    },
    {
      id: 'mazda', name: 'Mazda3 Sport', make: 'Mazda', trim: 'GT AWD · non-turbo automatic', year: 2027, body: 'Hatchback', gate: 'eligible',
      dims: [4459, 1795, 1440], fuel: 8.3,
      specBasis: 'Canadian specifications for the GT AWD. Body width excluding mirrors is from a secondary Canadian source (1,795 mm); published width with mirrors is 2,028 mm.',
      tech: [['Width including mirrors', '2,028 mm'], ['Fuel · city / highway', '9.3 / 7.0 L/100 km']],
      msrp: 37300, price: 40342, priceLabel: 'Illustrative Ontario cash estimate',
      priceBasis: 'MSRP plus $2,095 freight/PDE is $39,395. The estimate also includes $795 administration, $100 A/C levy, $30 tire duty and $22 OMVIC from a published Ontario fee example for a different Mazda3 Sport trim.',
      dealerCheck: 'Ask to try the full seat-height range and lumbar adjustment, and have the dealer demonstrate storing and recalling the seat position.',
      seat: ['yes', '10-way power · powered lumbar'], memory: ['yes', 'Driver’s seat memory'], camera: ['yes', '360° View Monitor'], front: ['yes', 'Front sensors'], rear: ['yes', 'Rear sensors'],
      summary: 'Shorter than the Hybrid sedan, with a 10-way power seat, seat memory, surround view and sensors at both ends.',
      try: 'Try the seating-height range and check pedal reach, rear-quarter visibility and the camera view when parking.',
      photo: ['mazda.jpg', 'Representative Mazda3 Sport · Mazda Canada'],
      official: 'https://www.mazda.ca/en/vehicles/mazda3-sport/',
      sources: [['Mazda Canada pricing and packaging', 'https://en.media.mazda.ca/vehicles?item=328'], ['Mazda Canada GT equipment and technical matrix (French)', 'https://www.mazda.ca/fr/vehicules/mazda3-sport/specifications/?trim=SXTL87%2FAA00'], ['Canadian non-turbo GT AWD dimensions and fuel rating', 'https://unhaggle.com/2027-Mazda-Mazda3%20Sport-Canada-Prices/GT%20AWD%206AT/'], ['Ontario fee illustration, FWD trim', 'https://www.mazdaoftoronto.com/en/new-catalog']]
    },
    {
      id: 'subaru', name: 'Impreza', make: 'Subaru', trim: 'RS AWD', year: 2027, body: 'Hatchback', gate: 'check',
      dims: [4475, null, 1480], fuel: 8.2, provisional: true,
      specBasis: 'Canadian third-party and dealer figures. Length, height and fuel consumption are provisional. Body width is omitted until the Canadian measurement basis is confirmed.',
      msrp: 34155, msrpLabel: 'Dealer-reported MSRP', price: 36891, priceLabel: 'Ontario dealer cash example',
      priceBasis: 'Otto’s Subaru example with itemized fees. A separate Pfaff Subaru listing showed $36,845 base and $37,075 for a specific vehicle. Use an itemized quote for your VIN.',
      dealerCheck: 'Before making a trip, ask for the Canadian VIN build sheet and a photo of the driver’s seat controls. Confirm power adjustment and lumbar first, then ask about seat memory, surround view, front sensors and Rear Automatic Braking with audible rear sonar.',
      researchNote: 'The 2026 Canadian RS had 10-way power and two-way lumbar. The U.S. 2027 RS lists a power seat in an optional package. Canadian VGARS 1X inventory is a lead; the Canadian power-seat fitment still needs confirmation.',
      seat: ['unknown', 'Confirm power seat on this VIN'], memory: ['unknown', 'Confirm memory on this VIN'], camera: ['unknown', 'Likely unavailable · confirm on this VIN'], front: ['unknown', 'Confirm front sensors on this VIN'], rear: ['unknown', 'Confirm rear sonar and braking on this VIN'],
      summary: 'A compact AWD hatchback. Ask for a photo of the 2027 driver’s seat controls before arranging a visit.',
      try: 'Confirm the seat and parking equipment on the VIN, then check visibility over the dash and during shoulder checks.',
      photo: ['subaru.jpg', 'Representative 2026 Impreza RS · Subaru Canada'],
      official: 'https://www.subaru.ca/',
      sources: [['Ontario 2027 cash price', 'https://www.subaruottawa.ca/en/new-catalog/subaru/2027-subaru-impreza-5-door-id36184'], ['2026 Canadian RS seat specification', 'https://m.subaru.ca/WebPage.aspx?ModelYear=2026&Range=Impreza&WebPageID=26274&WebSiteID=282'], ['2027 dimensions', 'https://autoreco.ca/en/catalog/subaru/impreza/2027/rs-5-portes'], ['2027 third-party equipment and fuel rating', 'https://rpmweb.ca/vehicules/subaru/impreza/2027/rs'], ['Ontario dealer specifications and price example', 'https://www.pfaffsubaru.com/new/2027-Subaru-Impreza-RS.html'], ['2027 U.S. seat package · market reference only', 'https://s3.amazonaws.com/subarumedia.iconicweb.com/mediasite/attachments/2027_Impreza_Specs_AAG.pdf#page=3']]
    },
    {
      id: 'taos', name: 'Taos', make: 'Volkswagen', trim: 'Comfortline 4MOTION', year: 2027, body: 'Crossover', gate: 'eligible',
      dims: [4467, 1841, 1654], fuel: 8.3, specBasis: 'Manufacturer',
      msrp: 36195, msrpLabel: 'Dealer-reported MSRP', price: 40217, priceLabel: 'Ontario dealer example',
      priceBasis: 'Volkswagen Villa advertised-price example. Ask for an itemized cash quote with optional protection products identified separately.',
      dealerCheck: 'If a dealer mentions seat memory on a Taos, ask for the factory option code or have them show the memory controls.',
      seat: ['yes', '8-way power with recline · 2-way powered lumbar'], memory: ['no', 'No factory memory'], camera: ['no', 'Rear camera with dynamic guidance'], front: ['yes', 'Front Park Distance Control'], rear: ['yes', 'Rear Park Distance Control'],
      summary: 'A short crossover with front and rear sensors and more body width than the other candidates.',
      try: 'Check step-in height and the view over the higher hood and dashboard.',
      photo: ['taos.jpg', 'Representative Taos · Volkswagen Canada'],
      official: 'https://www.vw.ca/en/models/new-vehicles/2027-taos.html',
      sources: [['2027 Canadian buyer’s guide', 'https://www.vw.ca/idhub/content/dam/onehub_pkw/importers/ca/2026/en/showroom/2027-buyers-guides/2027_Taos_BG_EN.pdf'], ['Dimensions and technical data', 'https://www.vw.ca/en/models/new-vehicles/2027-taos.html/__ui/technical-data.app'], ['Ontario dealer price example', 'https://www.volkswagenvilla.ca/new/2027-Volkswagen-Taos-Comfortline.html']]
    },
    {
      id: 'prius', name: 'Prius', make: 'Toyota', trim: 'Limited AWD', year: 2027, body: 'Liftback', gate: 'eligible',
      dims: [4598, 1781, 1430], fuel: 4.8, specBasis: 'Manufacturer',
      msrp: 44700, price: 47756.92, priceLabel: 'Manufacturer configurator estimate',
      priceBasis: 'Toyota Build & Price snapshot. The July 2026 launch estimate was $48,288 with applicable fees. Fees and regional pricing can differ.',
      dealerCheck: 'Have the dealer show the seat memory, Panoramic View Monitor and front and rear Parking Assist with Automatic Braking.',
      seat: ['yes', '8-way power'], memory: ['yes', 'Driver’s seat memory'], camera: ['yes', 'Panoramic View Monitor'], front: ['yes', 'Front assist with automatic braking'], rear: ['yes', 'Rear assist with automatic braking'],
      summary: 'A low hybrid liftback with seat memory, surround view and strong fuel economy.',
      try: 'Check the low roof during entry, and whether the steering wheel and instrument display line up comfortably.',
      photo: ['prius.jpg', '2027 Prius Limited AWD · Toyota Canada'],
      official: 'https://www.toyota.ca/en/vehicles/prius/overview/',
      sources: [['Ontario equipment and dimensions', 'https://www.toyota.ca/content/toyota/en/vehicles/brochures.generate.summaries.series-PRS.year-2027.province-ON.pdf'], ['Toyota launch and pricing', 'https://media.toyota.ca/en/releases/2026/what-s-new--the-2027-toyota-prius-and-prius-plug-in-hybrid.html'], ['Toyota Build & Price', 'https://www.toyota.ca/en/build-price/prius/']]
    },
    {
      id: 'kicks', name: 'Kicks', make: 'Nissan', trim: 'SR Premium AWD', year: 2027, body: 'Crossover', gate: 'excluded',
      dims: [4365, 1800, 1625], fuel: 7.8, specBasis: 'Manufacturer',
      msrp: 35998, price: 38816, priceLabel: 'Manufacturer launch estimate', priceBasis: 'Nissan Canada selling-price estimate that includes freight and applicable fees at launch.',
      seat: ['no', '6-way manual'], memory: ['no', 'No memory · manual seat'], camera: ['yes', 'Intelligent Around View Monitor'], front: ['yes', 'Front Parking Assist'], rear: ['yes', 'Rear sonar'],
      summary: 'The shortest vehicle researched. Its manual driver’s seat misses a required feature.',
      try: 'Retained for reference. The Canadian SR Premium package adds equipment such as the moonroof and audio, and the driver’s seat remains manual.',
      photo: ['kicks.jpg', '2027 Kicks SR Premium AWD · Nissan Canada'],
      official: 'https://www.nissan.ca/vehicles/crossovers-suvs/2027-kicks.html',
      sources: [['Nissan Canada press kit with trim, size and pricing', 'https://canada.nissannews.com/en-CA/releases/2027-nissan-kicks-press-kit']]
    }
  ]
};
