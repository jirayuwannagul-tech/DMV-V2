(function () {
  var data = {
    title: "Commercial Driver Handbook — CDL Class A & B",
    subtitle: "Essential 6-chapter summary from the California Commercial Driver Handbook (DL 650)",
    chapters: [
      {
        id: "ch1",
        title: "Chapter 1: CDL Classes & California Core Requirements",
        blocks: [
          {
            heading: "Differences Between CDL Class A and Class B",
            body: "A CDL Class A license is required to operate any combination of vehicles with a Gross Combination Weight Rating (GCWR) of 26,001 lbs or more, provided the towed vehicle has a Gross Vehicle Weight Rating (GVWR) of more than 10,000 lbs. A CDL Class B license is required to operate a single vehicle with a GVWR of 26,001 lbs or more, or any such vehicle towing a trailer with a GVWR of 10,000 lbs or less."
          },
          {
            heading: "Endorsements & Restrictions",
            body: "In addition to Class A or B, drivers may need special endorsements: T (Double/Triple Trailers), P (Passenger vehicles designed for 16 or more persons including the driver), N (Tank Vehicles), H (Hazardous Materials), and S (School Bus). Drivers who take the behind-the-wheel skills test in a vehicle with an automatic transmission receive Restriction E, prohibiting operation of commercial vehicles with manual transmissions."
          },
          {
            heading: "California DUI Rules & Speed Limit",
            body: "CDL holders operating a commercial motor vehicle (CMV) are prohibited from driving with a Blood Alcohol Concentration (BAC) of 0.04% or higher (stricter than the 0.08% passenger car limit). A first major DUI offense results in at least a 1-year CDL disqualification (or 3 years if transporting placarded hazardous materials). In California, the maximum highway speed limit for trucks with 3 or more axles or any vehicle towing a trailer is 55 mph."
          }
        ]
      },
      {
        id: "ch2",
        title: "Chapter 2: 7-Step Pre-Trip Vehicle Inspection",
        blocks: [
          {
            heading: "Systematic 7-Step Inspection Method",
            body: "1) Vehicle overview (check for leaks and leaning); 2) Engine compartment (oil, coolant, power steering fluid, belts, and hoses); 3) Engine start and in-cab inspection (air pressure gauges, warning lights, horn, wipers, mirrors); 4) Exterior lights check; 5) Walk-around inspection (tires, wheel hubs, suspension, brakes, frame); 6) Signal lights and trailer brake check; 7) Brake system tests (service brake, parking brake, and trailer brake)."
          },
          {
            heading: "Tire Tread Depth & Wheel Standards",
            body: "Front steer tires must have a minimum tread depth of 4/32 inch, while all other tires must have at least 2/32 inch. Recapped or regrooved tires are prohibited on the front wheels of a bus, and radial and bias-ply tires must never be mixed on the same axle. Check lug nuts to ensure none are loose and look for rust trails around nuts, which indicate looseness."
          },
          {
            heading: "Steering Wheel Play & Emergency Equipment",
            body: "Steering wheel play must not exceed 10 degrees (approximately 2 inches on a 20-inch steering wheel). Every commercial vehicle must carry required emergency equipment: a properly charged fire extinguisher, spare electrical fuses (if the vehicle uses replaceable fuses), and 3 reflective warning triangles (or flares/fusees), which must be placed at 10 feet, 100 feet, and 200 feet during roadside emergencies."
          }
        ]
      },
      {
        id: "ch3",
        title: "Chapter 3: Air Brakes",
        blocks: [
          {
            heading: "Air Compressor & Governor Operation",
            body: "The air compressor pumps air into the storage tanks, controlled by the air compressor governor. The governor stops pumping (cut-out) at around 125 psi (typically 120–135 psi) and resumes pumping (cut-in) when pressure drops to around 100 psi (typically 85–100 psi). A safety relief valve is also set to release excess pressure if tank pressure reaches 150 psi."
          },
          {
            heading: "Low Air Pressure Warning & Spring Brakes",
            body: "The low air pressure warning signal (both visual and audible) must activate before tank pressure drops below 60 psi (typically 55–60 psi). If pressure continues to drop into the 20–45 psi range, the tractor protection valve and parking brake valve pop out automatically, engaging the spring brakes to stop the vehicle in an emergency."
          },
          {
            heading: "Air Leakage Test & Emergency Braking Techniques",
            body: "For the Applied Leakage Test (engine off, parking brakes released, brake pedal held firmly for 1 minute after pressure stabilizes): maximum allowable air loss is 3 psi per minute for a single vehicle and 4 psi per minute for a combination vehicle (with brakes unapplied: 2 psi/min for single vehicles and 3 psi/min for combinations). For emergency stops, use controlled braking (apply brakes as hard as possible without locking the wheels) or stab braking (apply brakes fully until wheels lock, release immediately, and reapply once wheels roll again)."
          }
        ]
      },
      {
        id: "ch4",
        title: "Chapter 4: Combination Vehicles & Coupling",
        blocks: [
          {
            heading: "Coupling & Uncoupling Procedures",
            body: "Before backing the tractor under the trailer, verify that the fifth wheel jaws are open to receive the kingpin and that the trailer apron is slightly lower than the fifth wheel plate so it lifts slightly as it engages. After coupling, perform a tug test by leaving the trailer air supply valve applied and gently pulling forward in low gear. Then visually inspect that the locking jaws are fully closed around the kingpin shank with no gap between the fifth wheel and the trailer apron."
          },
          {
            heading: "Service Line & Emergency Line",
            body: "Combination vehicles connect two air lines through glad hands: the blue line is the service line (delivers air pressure when you press the brake pedal), and the red line is the emergency/supply line (supplies air to the trailer tanks and controls the trailer emergency brakes). If the red emergency line breaks while driving, air escapes, the tractor protection valve closes, and the trailer emergency brakes immediately lock."
          },
          {
            heading: "Preventing Jackknife & Trailer Swing",
            body: "Combination vehicles have a higher center of gravity and roll over more easily. Sudden steering or hard braking on slippery roads can lock tractor drive wheels, causing a tractor jackknife (recover by releasing the brakes and countersteering), or lock trailer wheels, causing trailer swing. Prevent both by slowing before curves, maintaining at least 1 second of following distance per 10 feet of vehicle length (plus 1 second above 40 mph), and never using the trailer hand valve instead of the service brake on slippery roads."
          }
        ]
      },
      {
        id: "ch5",
        title: "Chapter 5: Cargo Securement",
        blocks: [
          {
            heading: "Weight Distribution & Center of Gravity",
            body: "Place heavy cargo as low as possible and balance weight evenly side-to-side and front-to-back. Overloading the front (steering) axle makes steering difficult and hazardous; placing too much weight at the rear reduces weight on the front wheels, impairing steering control and increasing rear sway."
          },
          {
            heading: "Tie-Downs, Blocking & Bracing",
            body: "The aggregate working load limit of all tie-downs must be at least half the total weight of the cargo. Use at least 1 tie-down for cargo 5 feet or less in length (2 tie-downs if over 1,100 lbs), at least 2 tie-downs for cargo over 5 to 10 feet, and 1 additional tie-down for every additional 10 feet of length. Use blocking and bracing to prevent cargo from shifting forward, backward, or sideways. Inspect cargo and tie-downs within the first 50 miles of a trip and every 3 hours or 150 miles thereafter."
          }
        ]
      },
      {
        id: "ch6",
        title: "Chapter 6: Hours of Service (HOS), Mountain Driving & Railroad Crossings",
        blocks: [
          {
            heading: "Hours of Service Rules (Property-Carrying Drivers)",
            body: "Property-carrying commercial drivers may drive a maximum of 11 hours after 10 consecutive hours off duty, within a 14-consecutive-hour on-duty window. A 30-minute break is required after 8 cumulative hours of driving. Drivers may not drive after 60 hours on duty in 7 consecutive days or 70 hours in 8 consecutive days (the weekly cycle may be reset with a 34-hour off-duty restart)."
          },
          {
            heading: "Mountain Driving & Steep Downgrades",
            body: "Before descending a long, steep grade, select a low gear that lets you control speed with minimal braking. Use snub braking: apply the brakes firmly enough to reduce speed by about 5 mph below your safe speed, then release the brakes so they can cool. Never ride the brakes continuously, as overheating causes brake fade and complete loss of braking power."
          },
          {
            heading: "Railroad Crossing Safety",
            body: "Never shift gears while crossing railroad tracks, as stalling or missing a gear can trap the vehicle on the tracks. Before crossing, verify that there is enough space on the far side for your entire vehicle to clear the tracks. Passenger buses and placarded HazMat vehicles must stop 15 to 50 feet from the nearest rail, open the door or roll down the window to listen for trains, and look both ways before crossing."
          }
        ]
      }
    ]
  };
  if (typeof window.registerHandbookTranslation === 'function') {
    window.registerHandbookTranslation('cdl-ab', 'en', data);
  } else {
    window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
    window.DMV_HANDBOOK_I18N['cdl-ab'] = window.DMV_HANDBOOK_I18N['cdl-ab'] || {};
    window.DMV_HANDBOOK_I18N['cdl-ab']['en'] = data;
  }
})();
