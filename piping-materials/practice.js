/* Illustrative excerpts for the training widgets. These are deliberately incomplete orders. */
const descriptions=[
 ['Carbon steel pipe',1,'a106 b10m',[
 ['ASTM','Publisher','ASTM International publishes this specification. The manufacturer is a separate organisation.'],
 ['A106','Product specification','This document covers seamless carbon steel pipe for high-temperature service.'],
 ['Gr B','Grade','Grade B is one set of chemistry and strength requirements within A106.'],
 ['SMLS','Manufacture','The pipe has no longitudinal manufacturing weld. A106 requires a seamless pipe.'],
 ['NPS 4','Nominal size','Also called DN 100 in this example. Its steel pipe outside diameter is 114.3 mm.'],
 ['SCH 40','Wall series','At NPS 4 in ASME B36.10, Schedule 40 has a nominal wall of 6.02 mm.'],
 ['BE','Ends','Bevelled ends have a sloping edge for the specified weld preparation.']
 ]],
 ['Stainless steel pipe',3,'A312 b19',[
 ['ASTM A312','Product specification','Austenitic stainless steel pipe. This document includes more than one manufacturing route.'],
 ['TP316L','Grade','316L is a low-carbon, molybdenum-bearing stainless steel. Keep the full pipe grade on the order.'],
 ['SMLS','Manufacture','This offer specifically calls for seamless construction.'],
 ['NPS 2','Nominal size','A size name corresponding to DN 50 in this example.'],
 ['SCH 10S','Wall series','Read the 10S column in the specified stainless dimensions table. The S is part of the designation.']
 ]],
 ['Butt-weld elbow',5,'A234 b9 b25',[
 ['90°','Angle','The flow path turns through a right angle.'],
 ['LR','Shape','Long radius. A short-radius elbow would occupy a different space.'],
 ['BW','Connection','The pipe end and fitting end meet for a butt weld.'],
 ['NPS 4','Size','Both connections in this equal-size elbow example are NPS 4.'],
 ['SCH 40','Wall designation','Match the specified end wall and preparation to the connected pipe.'],
 ['ASTM A234','Material specification','Wrought carbon or alloy steel fittings in the scope of this specification.'],
 ['WPB','Grade','The carbon steel fitting grade required here. This is different from the pipe grade name.'],
 ['ASME B16.9','Fitting standard','Use this product standard for applicable factory-made wrought butt-weld fittings.']
 ]],
 ['Weld neck flange','joint','A105 b16',[
 ['WN','Style','The tapered weld neck connects to the pipe using a butt weld.'],
 ['RF','Face','A raised face holds the specified gasket against the mating face.'],
 ['NPS 4','Size','The nominal size of the pipe connection.'],
 ['CL 150','Rating series','Check the pressure and temperature table for this material group. 150 is a class label.'],
 ['SCH 40 bore','Bore','The flange bore and welding end must match the specified pipe and design detail.'],
 ['ASTM A105','Material specification','Carbon steel forging for this flange. This designation does not set the flange class.'],
 ['ASME B16.5','Flange standard','Use it for covered sizes, dimensions, drilling and pressure–temperature ratings.']
 ]],
 ['Gate valve',5,'A216 b34 valvest s2',[
 ['GATE','Valve type','A gate moves across the flow path. This example is for isolation.'],
 ['NPS 4','Size','This is the connection size. Internal passage dimensions need a separate check.'],
 ['CL 150','Rating series','Check body rating and other limits, especially seats and packing.'],
 ['RF','Ends','The raised-face flanged ends need compatible mating flanges and gaskets.'],
 ['ASTM A216','Body product','A carbon steel casting specification.'],
 ['WCB','Body grade','The cast body grade. Ask for the trim and seat specifications separately.'],
 ['API 600','Product requirements','Applies to covered steel gate valves when specified. Check any additional testing standard.']
 ]],
 ['Polyethylene water pipe',3,'s5 s8 sdr',[
 ['PE 100','Material designation','A polyethylene strength classification. The number 100 does not state the pipe pressure in bar.'],
 ['110 mm OD','Outside diameter','This series uses the stated outside diameter. Do not substitute the OD from a steel NPS table.'],
 ['SDR 11','Dimension ratio','In this example, 110 divided by 11 gives 10 mm. Verify the actual specified minimum wall and rounding in the table.'],
 ['ISO 4427-2','Product standard','The pipe part of an ISO polyethylene piping system. Verify the application, fittings and joint system.']
 ]],
 ['Stud and nut set','joint','A193 A194 grade',[
 ['STUD','Component','A threaded rod used with nuts to clamp mating flanges.'],
 ['ASTM A193','Stud specification','Bolting specification used here. Check the ordered edition and service limits.'],
 ['B7','Stud grade','The material grade for this stud. It leaves length, thread and finish to be specified.'],
 ['NUT','Component','A mating threaded part. Its dimensions, material and finish must suit the stud.'],
 ['ASTM A194','Nut specification','The specification used for the nuts in this example.'],
 ['2H','Nut grade','A possible nut grade paired with B7 in some services. Use the approved joint specification.']
 ]]
, 
 ['Full ASTM designation',1,'naming a106 B88',[
 ['ASTM','Publisher','ASTM International assigns the document identifier.'],
 ['A','Category','A groups iron-based metals and products, including steel. A document starting with B, such as B88 for copper water tube, belongs to the nonferrous group.'],
 ['106','Identifier','This assigned number identifies the document within the A group. It tells you nothing about pressure, diameter or temperature.'],
 ['/A106M','Unit systems','The M identifies SI units. This combined specification has separate inch-pound and SI requirements. Keep to the unit system required by the order.'],
 ['-26','Edition year','The year of adoption or revision is 2026 in this example. A separate year in parentheses on an ASTM document indicates reapproval. Check which edition the project requires.'],
 ['Grade B','Grade','The grade letter belongs to this pipe specification. Its position is different from the leading letter of a document such as B88.']
 ]]
];
const families=[
 ['Carbon steel','A106 Gr B','A234 WPB','A105','A216 WCB','Look for rust, wall loss and the actual corrosion-control plan.'],
 ['Low-temperature steel','A333 Gr 6','A420 WPL6','A350 LF2 Cl 1','A352 LCB','Match required toughness and test temperature for each item.'],
 ['316L stainless','A312 TP316L','A403 WP316L','A182 F316L','A351 CF3M','Check chloride exposure, crevices and fabrication controls. The cast grade has its own requirements.'],
 ['304L stainless','A312 TP304L','A403 WP304L','A182 F304L','A351 CF3','Check corrosive fluids and cleaning chemicals. The L refers to low carbon in the wrought grades.'],
 ['Chromium–molybdenum','A335 P22','A234 WP22 Cl 3','A182 F22 Cl 3','See valve data sheet','Review design life at temperature, welding procedure and required heat treatment.']
];
const sizes=[[1,25,33.4,3.38,4.55],[2,50,60.3,3.91,5.54],[3,80,88.9,5.49,7.62],[4,100,114.3,6.02,8.56]];
const bids=[
 ['Product','ASTM A106','ASTM A53','The product specifications differ. Request the specified product or a formal deviation.'],
 ['Grade label','B','B','The letter is the same, but it belongs to different specifications. It cannot prove equivalence.'],
 ['Manufacture','Seamless','Type E (ERW)','The offer uses a welded seam. The order requires seamless construction.'],
 ['Nominal size','NPS 4','NPS 4','The nominal sizes match.'],
 ['Pipe wall','Schedule 40','Schedule 80','The thicker wall changes bore and weight. It needs a technical review.'],
 ['Ends','Bevelled','Bevelled','Both descriptions call for bevelled ends. Confirm the detailed preparation.'],
 ['Certificate','EN 10204 Type 3.1','Unspecified','Evidence is missing. Ask for confirmation of the required inspection document type.']
];
const exam=[
 [0,'A flanged pump joint needs a replaceable sealing element. Which item do you look for in the parts list?','A compatible gasket','A branch tee','A pipe reducer','The gasket seals the mating faces when the joint is correctly assembled.'],
 [1,'A quote reads “Grade B, 4 inch”. Which information is still essential for identifying the steel product?','Full product specification and route','The supplier’s delivery vehicle','The flange colour','Several specifications contain Grade B. The product document and route identify which pipe is offered.'],
 [3,'A drawing gives ASTM A105 for a forging. Where do you check the drilling of an NPS 4 Class 300 flange in scope?','ASME B16.5','ASME B31.4','ASTM A193','Material, bolt grade and flange dimensions answer different questions. B16.5 covers the flange pattern.'],
 [4,'Which code would you investigate first for a covered natural gas transmission line?','ASME B31.8','API Spec 5L','ASME B16.9','B31.8 addresses gas transmission systems. Confirm the boundary and governing requirements.'],
 [6,'A low-temperature purchase calls for an impact test. Which record answers the request?','Impact results at the required temperature','Outside diameter alone','A list of paint colours','Check the required specimen, test temperature, energy and applicable criteria.'],
 [7,'A forging is specified as A182 F316L. A vendor quotes A312 TP316L. What changed?','The product form and specification','Only the spelling','Only the length','A312 describes pipe. A182 F316L is a forging grade in this example.'],
 [8,'The contractor proposes a PE water pipe. Where should the pressure check start?','The specified pipe system and temperature-dependent rating','The outside colour','A steel flange class number alone','Use the applicable PE product standard and manufacturer data, including joints and temperature.'],
 [9,'A round unlined pipe has OD 88.90 mm and nominal wall 5.49 mm. What is its nominal bore?','77.92 mm','83.41 mm','88.90 mm','Subtract two walls. 88.90 minus 10.98 equals 77.92 mm.'],
 [11,'Both flanges are Class 150, but their materials differ. What do you compare?','Each material group’s rating at design temperature','Only the nominal size','150 psi for both','Use the correct rating tables and notes. Check the other parts of the joint too.'],
 [13,'The order calls for a spiral-wound gasket. Which standard is the first reference among these?','ASME B16.20','ASME B16.11','ASTM A350','B16.20 covers metallic gasket types including spiral-wound gaskets. Also verify materials and facing.'],
 [14,'A vendor supplies an A216 WCB certificate for a valve body. Which detail still needs its own evidence?','The valve seat material and allowable conditions','Whether WCB is the stated body grade','Whether the document mentions A216','A body certificate cannot establish seat limits, trim materials or leakage test results.'],
 [16,'The ordered grade matches, but the delivered heat number is absent from the certificate. What should happen?','Hold the item and ask quality staff to restore traceability','Accept it based on appearance','Copy a heat number from a nearby pipe','The evidence must link to the particular material delivered. A matching grade on its own cannot provide that link.']
];
