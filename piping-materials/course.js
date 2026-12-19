/* Three lessons in each chapter. Each question stores the answer before the two distractors.
   The viewer changes the order before presenting the choices. */
const chapters = [
 ['Meet the pipe','Read a marking and name the parts of a joint.','A carbon steel pipe with a printed marking'],
 ['Codes & standards','Find the right document for each question.','Three handbooks for codes, standards and specifications'],
 ['Material families','Compare carbon steel, stainless, alloys and plastics.','Three pipes showing different metal finishes'],
 ['Size, wall & pressure','See what changes when the pipe wall gets thicker.','Two pipe sections with different wall thicknesses'],
 ['Fittings, flanges & valves','Match each part to its material and product standard.','A flanged gate valve with a handwheel'],
 ['From drawing to delivery','Read a line class, check an offer and trace a delivery.','A material inspection checklist']
];
const lessons=[
{
 title:'What makes up a piping system?',
 intro:'Imagine moving water from a tank to a pump. You need a path for the water, a way to turn corners and a way to remove the pump for repair.',
 ideas:[
 ['Follow the water','The **pipe** carries water. An **elbow** turns a corner. A **tee** gives the water a second path, and a **reducer** connects two different sizes. These shaped pieces are called fittings.'],
 ['Make a joint you can take apart','A **flange** is a rim with holes for bolts. Two compatible flanges face each other. Bolts squeeze a **gasket** between them to seal the joint. The drawing separates the parts and leaves out the bolts so you can see the faces.'],
 ['Control the flow','A **valve** opens, closes or regulates a flow path, depending on its design. The outer body holds the pressure. The working parts inside may need different materials.']
 ],
 tool:'joint',
 example:'At the pump, the pipe may end in a flange that bolts to the pump connection. During an approved shutdown, a maintenance team can disconnect this joint without cutting the pipe.',
 remember:'Name the part before looking up the material. A pipe, elbow and flange can all be steel and still need three different specifications.',
 refs:'codes b9 b16 b20 b34',
 quiz:[
 ['Which part seals the space between two flange faces?','Gasket','Tee','Pipe wall','Bolts press the gasket against both faces. A tee creates a branch.'],
 ['A water line needs a branch to a second pump. Which fitting makes a branch?','Tee','Elbow','Reducer','A tee has a third connection. An elbow changes direction and a reducer changes size.']
 ]
},
{
 title:'Read the writing on a pipe',
 intro:'Read a pipe marking like a food label. Each part answers a different question. Start with the product and grade, then look at how it was made and how big it is.',
 ideas:[
 ['Who wrote the specification?','**ASTM International** publishes technical documents. The letters ASTM tell you who published this one. They do not identify the mill that made the pipe.'],
 ['Which product and grade?','**A106** identifies a specification for seamless carbon steel pipe for high-temperature service. **Grade B** is one version within it, with requirements for what is in the steel and how it performs in tests.'],
 ['What is still missing?','**SMLS** means seamless. **NPS 4** is a size name. **SCH 40** identifies a wall series for that size. None of these alone gives the safe operating pressure.']
 ],
 tool:'decode0',
 table:[['ASTM A106/A106M-26 Grade B','Read the full designation'],['A','The ASTM group for iron-based metals and products. B at the start of B88 identifies a different group.'],['106','An assigned document number. It does not encode strength or pressure.'],['A106 / A106M','The combined document has inch-pound and metric (SI) requirements. Use one system consistently.'],['-26','The 2026 edition in this example. The project may call for an earlier edition.'],['Grade B','A grade within A106. Here B is a grade, while B at the start of B88 is a document category.']],
 example:'Say it in one sentence. “I have seamless carbon steel pipe to ASTM A106 Grade B, size NPS 4, Schedule 40.” A real order also specifies details such as the edition, ends, length, tests and documentation.',
 remember:'ASTM A106 Grade B and ASTM A53 Grade B share a letter. Each has its own requirements. Always read the number before the grade.',
 refs:'naming a106 a53 B88 b10m',
 quiz:[
 ['In ASTM A106 Grade B, which part identifies the product specification?','A106','Grade B','Schedule 40','A106 identifies the product requirements. B identifies the grade under those requirements.'],
 ['Does this marking tell you a safe pressure for the installed line?','No, the design and other parts also matter','Yes, it is 40 bar','Yes, it is 106 bar','The schedule is a wall series, and 106 is a document number. A pressure check needs design conditions, material properties and component ratings.']
 ]
},
{
 title:'How steel pipe is made',
 intro:'Picture making a hollow tube in two ways. You can open a hole through a solid piece, or curve a strip until the edges meet and join them.',
 ideas:[
 ['Seamless pipe','A mill pierces and shapes a hot solid piece of steel. The finished pipe has no seam from forming the tube. You may still see welds where lengths of pipe join on site.'],
 ['Welded pipe','The mill forms strip or plate into a cylinder and joins the edges. **ERW** means electric-resistance welded. Heat from electrical resistance and pressure join the edges. Other welding methods also exist.'],
 ['Forged, wrought and cast','**Wrought** metal has been worked into shape. A **forging** is one kind, shaped by compressive force. A **casting** starts as liquid metal poured into a mould. Different routes need different controls and tests.']
 ],
 table:[['Product','Example','Clue'],['Pipe','A106 Gr B','Seamless'],['Pipe','A53 Type E Gr B','ERW'],['Flange','A105','Forging'],['Valve body','A216 WCB','Casting']],
 example:'An order calls for A106 Grade B. An offer reads “A106 Grade B, ERW”. These words conflict because A106 covers seamless pipe. Flag the conflict and request a corrected offer and supporting documents.',
 remember:'A manufacturing route is one requirement. Check the approved specification and required inspections before accepting a different route.',
 refs:'a106 a53 A105 A216 A312',
 quiz:[
 ['Which offer conflicts with the scope of ASTM A106?','A106 ERW','A106 seamless','A106 SMLS','ERW creates a welded seam. SMLS is another way to write seamless.'],
 ['A valve body was formed by pouring molten metal into a mould. What is it?','A casting','A forging','A pipe schedule','A casting solidifies in a mould. A forging is shaped under pressure.']
 ]
},
{
 title:'Code, standard or specification?',
 intro:'Think of building a house. Building rules cover the whole structure. A standard door size helps the door fit. A purchase specification tells the supplier exactly which door to deliver.',
 ideas:[
 ['Code • How must the system work?','A piping **code** gives rules for the whole system, from design to testing within its scope. ASME B31.3 is a process piping example. A law, contract or approved design basis can make a document applicable.'],
 ['Standard • How do the parts fit?','A component or dimensional **standard** can define sizes, ratings, testing and markings. ASME B16.5 covers specified flanges. ASME B36.10 gives steel pipe dimensions.'],
 ['Specification • What must be supplied?','A **product specification** sets requirements for a product. A project specification adds the project choices. ASTM A105 can describe the metal product for a forged flange, while the project selects the size, style, class and inspections.']
 ],
 table:[['Question about a flange','Where to start'],['Which system rules?','Approved basis, e.g. ASME B31.3'],['What material product?','ASTM A105 for this forging'],['Which dimensions and rating?','ASME B16.5 within its scope'],['Which one may we order?','Approved project piping class and order']],
 example:'A buyer asks for “a B16.5 flange”. You still need the material, nominal size, pressure class, facing, flange style and any bore or end requirements. Ask for the project piping class and data sheet.',
 remember:'These names can overlap. An ASTM specification is also a standard. Identify the question a document answers, and check how the project invokes it.',
 refs:'codes b16 A105 b10m pj',
 quiz:[
 ['Where would you start for the bolt hole pattern of an NPS 4 Class 150 steel flange within scope?','ASME B16.5','ASTM A105','ASME B31.8','B16.5 addresses flange dimensions and drilling. A105 specifies the forging.'],
 ['The flange dimensions fit. What tells you whether its steel forging meets the ordered material specification?','Compare its traceable certificate and required checks with the order','Measure the bolt holes again','Read only the flange class','Dimensions establish fit. You also need material evidence and the required inspection checks.']
 ]
},
{
 title:'Which piping code applies?',
 intro:'Two pipes may both carry steam and follow different rules. Find out what system each pipe belongs to and where the code boundary lies.',
 ideas:[
 ['Begin with the design basis','The **design basis** records the rules and conditions used for a project. Check local regulations, the owner’s requirements and the specific edition adopted. Scope means what a document covers and excludes.'],
 ['Find the boundary','Look at the piping and instrumentation diagram, or **P&ID**, and the line list. A marked boundary may separate a transport pipeline, a plant process line and boiler piping. Ask the responsible engineer to resolve unclear limits.'],
 ['Separate a product from a system','API Spec 5L describes steel line pipe. A system code such as ASME B31.4 or B31.8 can apply to a pipeline made from it. These documents answer different questions.']
 ],
 table:[['Possible system','Code to investigate'],['Power station piping','ASME B31.1'],['Process plant piping','ASME B31.3'],['Covered liquid or slurry transport','ASME B31.4'],['Gas transmission and distribution','ASME B31.8']],
 example:'A chemical plant has a steam header and a nearby boiler. “Steam” alone cannot choose B31.1 or B31.3. Locate the approved boundary, review both scopes and confirm the applicable rules for each section.',
 remember:'Use the project’s stated edition and applicable amendments. A newer catalogue entry does not automatically change the contract.',
 refs:'b1 codes b4 b8 s1 s3',
 quiz:[
 ['Which document describes the line pipe product itself?','API Spec 5L','ASME B31.8','ASME B31.4','API 5L specifies the pipe. B31.8 and B31.4 address covered pipeline systems.'],
 ['A drawing says “steam”. What do you need next to identify the code?','System scope and approved code boundary','Paint colour','Pipe length','More than one code can cover steam. Check the design basis, jurisdiction and limits of each system.']
 ]
},
{
 title:'Read a project piping class',
 intro:'A project may need thousands of parts. A piping material specification, or PMS, gives engineers a controlled list of the parts they can use for each piping class.',
 ideas:[
 ['Find the line number','A line number identifies a pipe run. Read its fields with the project legend. Many projects encode the size, service, sequence and class. Other projects put the class in a separate line list column.'],
 ['Find the right row','Open the approved revision of the class sheet. Match the service, limits, size range and component. Read the notes because they may change a requirement at one size or for one branch.'],
 ['Keep three meanings of class apart','**CS01** below is a project identifier. **Class 150** describes a flange rating series. **LF2 Class 1** identifies a material requirement in a forging specification. Each class belongs to its own document.']
 ],
 table:[['Example tag','100-CW-017-CS01'],['100','DN 100 nominal size'],['CW','Cooling water in this legend'],['017','Line sequence'],['CS01','Project piping class']],
 example:'In the fictional CS01 sheet, the DN 100 pipe row says A106 Grade B, seamless, Schedule 40. The flange row says A105, weld neck, raised face, Class 150. The part name tells you which row to use.',
 remember:'Never carry a class name, abbreviation or colour code from one company to the next without its legend. Resolve conflicting revisions before ordering.',
 refs:'a106 A105 b16 a350',
 quiz:[
 ['In this example, where do you look for permitted branch fittings?','The CS01 sheet and its branch notes','The number 017','The CW abbreviation alone','The project class points to permitted parts. 017 is only the sequence in this example.'],
 ['A second project also uses CS01. Can you reuse the first sheet?','Only after checking that project’s approved definition','Yes, CS01 is universal','Yes, if pipe colour matches','Piping class identifiers are project-specific. The same letters can represent different limits and components.']
 ]
},
{
 title:'Carbon steel, cold service and heat',
 intro:'A steel spoon bends. A glass tumbler may snap. A material that carries a heavy load can still crack suddenly if it loses toughness in the cold.',
 ideas:[
 ['Carbon steel • CS','Carbon steel combines iron, carbon and controlled amounts of other elements. It is widely available. Water and oxygen can cause rust, so engineers check the fluid, surrounding air or soil, protection and expected metal loss.'],
 ['Low-temperature carbon steel • LTCS','At low temperature some steels break with little bending. **Toughness** describes resistance to fracture. A Charpy test measures the energy a notched sample absorbs when struck at a stated temperature. Check the required results and any code exemptions.'],
 ['Alloy steel for heat','At high temperature a metal under load can slowly deform over time. This is **creep**. Chromium and molybdenum alloy steels such as A335 P22 are candidates for some hot duties. Their welding and heat treatment need careful control.']
 ],
 tool:'matrix0',
 example:'A pipe certificate shows high strength. The project also specifies impact tests at a stated temperature. Strength data cannot answer that second question. Request the matching toughness evidence.',
 remember:'Check the minimum design metal temperature as well as the maximum. Start-up, shutdown and a drop in pressure can create conditions different from normal operation.',
 refs:'a106 a333 A335 A420 a350 lt csmo mat',
 quiz:[
 ['Which result is especially useful when a cold-service order requires toughness evidence?','Impact energy at the stated test temperature','Paint thickness','Nominal size','A Charpy result has meaning together with the test temperature, specimen and applicable acceptance rules.'],
 ['A loaded hot pipe slowly changes shape over years. What is the concern called?','Creep','Nominal size','Pickling','Creep is time-dependent deformation under load. Temperature, stress and time all matter.']
 ]
},
{
 title:'Stainless steel and other metals',
 intro:'A shiny surface is a poor way to identify steel. Two pieces can look the same while their chemistry and corrosion resistance differ.',
 ideas:[
 ['What protects stainless steel?','Chromium helps form a thin protective surface film. Chlorides, such as salts dissolved in water, can break down that film in small areas. The resulting holes are called pits. Tight gaps can also trap concentrated fluid.'],
 ['304L, 316L and duplex','316L contains molybdenum, which generally improves resistance to pitting compared with 304L. The **L** indicates a low-carbon grade. Duplex stainless steel has two metal structures, ferrite and austenite, and needs care during welding to preserve the balance.'],
 ['Other choices','Copper tube is common in some water systems. Nickel alloys and titanium can be candidates in particular corrosive environments. Identify the actual chemical, concentration, impurities, temperature and contact with other metals before comparing options.']
 ],
 tool:'matrix2',
 example:'A vendor offers a valve body marked CF3M for a line whose pipe reads TP316L. The different letters may be appropriate because the body is cast. Check the valve data sheet and casting specification before deciding.',
 remember:'Do not approve a grade for seawater just because it says “stainless”. Consider chloride content, temperature, crevices, stagnant periods and corrosion evidence.',
 refs:'A312 A403 A182 A351 A790 A815 B88 mat sss cr',
 quiz:[
 ['What does the L in 316L indicate?','Lower carbon content','Larger diameter','Long radius','L identifies the low-carbon version. LR on an elbow is a different abbreviation.'],
 ['Which is an example of a forged stainless flange grade?','A182 F316L','A312 TP316L','A351 CF3M','A182 covers the forging. A312 covers pipe and A351 covers castings.']
 ]
},
{
 title:'Plastics, linings and Indian Standards',
 intro:'A plastic water pipe does not form iron rust. It can still soften, expand, degrade in sunlight or lose strength in contact with a chemical.',
 ideas:[
 ['Choose the complete system','**PVC** is polyvinyl chloride. **CPVC** is chlorinated PVC. **PE** is polyethylene, and HDPE is a high-density form. Look up the particular compound, pressure at temperature, joining method, support spacing and exposure limits.'],
 ['Check the inside as well as the outside','A lined steel pipe has an inner barrier and a structural shell. Check liner compatibility, vacuum limits and joint details. **GRP** uses glass fibres and a resin. Both the resin and the reinforcing structure matter.'],
 ['Read the right national standard','On an Indian job, look for Indian Standards published by BIS. Check whether a particular standard or certification is required. Similar names in IS, ASTM and ISO documents do not prove equivalence.']
 ],
 table:[['Product example','Reference to check'],['Steel tubes','IS 1239 Part 1'],['Water and sewage steel pipe','IS 3589'],['PE water supply pipe','IS 4984 or ISO 4427-2 as specified'],['PVC pipe','ASTM D1785'],['CPVC pipe','ASTM F441/F441M'],['PE pipe by outside diameter','ASTM F714']],
 tool:'decode5',
 example:'A supplier quotes PE water pipe with the same nominal diameter as the steel option. Check the actual outside diameter, wall, bore, transition fitting, pressure limits and fitting system before assuming it connects.',
 remember:'Use the manufacturer’s verified pressure and temperature information for the entire system, including fittings and joints. A water pressure rating alone cannot approve gas service.',
 refs:'D1785 F441 F714 s5 s7 s8 grp pet',
 quiz:[
 ['Which Indian Standard would you check for PE water supply pipe?','IS 4984','IS 3589','IS 1239 Part 1','IS 4984 addresses PE water pipe. The other two examples cover steel products.'],
 ['Which change calls for a fresh review of a plastic line?','A higher operating temperature','Printing the same drawing again','Renaming the drawing folder','Higher temperature can change pressure capacity, expansion and compatibility. Review the full system.']
 ]
},
{
 title:'Nominal size and actual diameter',
 intro:'A size name works like a shoe size. It helps you choose a matching item, but it is not a direct measurement of the opening.',
 ideas:[
 ['NPS and DN','**Nominal pipe size** is usually written NPS. **DN** is another nominal size designation. In this steel pipe series, NPS 4 pairs with DN 100. The outside diameter is 114.3 mm.'],
 ['Outside, wall and opening','Measure across the outside through the centre to get **OD**. Measure across the opening to get **ID**. The metal in between has wall thickness **t** on both sides.'],
 ['Calculate a nominal bore','Subtract two wall thicknesses from the outside diameter. For an unlined round pipe, **ID = OD − 2 × t**. Actual measurements vary with manufacturing tolerances, shape, lining and deposits.']
 ],
 tool:'wall',
 example:'For NPS 4 Schedule 40, the OD is 114.30 mm and the nominal wall is 6.02 mm. Subtract 6.02 mm twice. The nominal inside diameter is 102.26 mm.',
 remember:'A nominal size is useful for choosing a row in a table. Use actual dimensions for clearance checks and an appropriate bore for flow calculations.',
 refs:'b10m s6 dim',
 quiz:[
 ['What is the nominal inside diameter for OD 60.30 mm and wall 3.91 mm?','52.48 mm','56.39 mm','60.30 mm','Two walls use 7.82 mm. Subtract that from 60.30 mm to get 52.48 mm.'],
 ['Which OD goes with NPS 4 in this steel pipe series?','114.3 mm','100 mm','4 mm','DN 100 and NPS 4 are size names. Their OD in this series is 114.3 mm.']
 ]
},
{
 title:'Schedule, SDR and corrosion allowance',
 intro:'Imagine two drinking straws that fit the same hole in a lid. If one has a thicker wall, its opening is smaller.',
 ideas:[
 ['A schedule selects a column','Start with the dimensional standard. Find the nominal size row and the schedule column. Schedule 40 at NPS 2 has a different wall from Schedule 40 at NPS 4. Retain the S in stainless schedules such as 40S because some sizes differ.'],
 ['An SDR describes a ratio','For the polyethylene example, **SDR** compares nominal outside diameter with specified minimum wall. A lower SDR at the same diameter means a thicker wall. Use the listed dimensions because standards include rounding rules.'],
 ['Allow for metal loss and variation','The design may include extra wall called **corrosion allowance**. A manufacturing tolerance is the permitted variation in the supplied wall. A designer must consider both, along with pressure, loads and other code requirements.']
 ],
 tool:'wall',
 example:'Change the NPS 4 example from Schedule 40 to Schedule 80. The OD stays 114.3 mm. The wall grows from 6.02 to 8.56 mm. The opening shrinks by 5.08 mm because the thicker wall takes space on both sides.',
 remember:'The number 40 means neither 40 mm nor 40 bar. A thicker alternative can change flow, weight, supports, end matching and cost. Review a substitution before accepting it.',
 refs:'b10m b19 F714 sdr dim codes',
 quiz:[
 ['For the same NPS 4 steel pipe, what happens from Schedule 40 to 80?','Smaller bore, same OD','Same bore, larger OD','Both diameters grow','The wall thickens inward. Compare the two sections in the wall viewer.'],
 ['At the same PE outside diameter, which has the thicker wall?','SDR 11','SDR 17','They must be identical','The ratio divides diameter by wall. A smaller ratio at the same diameter implies more wall.']
 ]
},
{
 title:'Pressure class and temperature',
 intro:'Pressure pushes on the pipe and its joints. As temperature changes, the amount a material or seal can safely withstand can change too.',
 ideas:[
 ['A class is a table label','For a flange, **Class 150** points to a rating series. You cannot read it as 150 psi or 150 bar. The applicable standard, material group and design temperature give the pressure rating for that combination.'],
 ['Compare conditions together','Get the required pressure and corresponding temperature for each design case. Look up the correct rating and all notes in the project edition. A normal operating reading may miss a critical case.'],
 ['Check the complete line','Check the pipe wall under the design code, flange joints, valve body and seats, gaskets, bolting and equipment limits. Each relevant part must meet the conditions. The most restrictive one can limit the assembly.']
 ],
 table:[['You see','What to ask for'],['Schedule 40','Size and pipe dimensional standard'],['Class 150 RF','Flange standard, material group, temperature and face'],['PN 16','Applicable PN standard, material and temperature'],['CS01','Approved project class sheet']],
 example:'A fictional exercise gives a design pressure of 12 bar. At the stated temperature, a checked flange limit is 16 bar but a valve seat limit is 10 bar. The seat falls short by 2 bar. These invented values are for comparison practice only.',
 remember:'Do not convert a flange class directly to PN, bar or psi. Confirm ratings, facing, drilling and the mating component before treating two parts as compatible.',
 refs:'b16 b47 b34 codes',
 quiz:[
 ['What pressure can a Class 150 flange handle based on that label alone?','It cannot be determined','Exactly 150 psi','Exactly 150 bar','The material group, temperature, applicable standard and other limits are missing.'],
 ['In the fictional example, what prevents acceptance at 12 bar?','The seat limit of 10 bar','The flange limit of 16 bar','The example uses bar','The valve seat limit is lower than the required pressure. Passing the flange check cannot fix this.']
 ]
},
{
 title:'Elbows, tees and joining methods',
 intro:'A drawing shows where a pipe turns. To order the turn, you need its angle, shape, size, wall, end type and material.',
 ideas:[
 ['Describe the shape','An elbow changes direction. A **long-radius** elbow takes up a different space from a short-radius one. A reducing tee has a smaller branch. A concentric reducer keeps the centres aligned. An eccentric reducer offsets them.'],
 ['Describe the connection','**BW** ends meet for a butt weld. In **SW**, the pipe enters a socket for a weld at the socket edge. **THD** means a threaded connection. Check the approved class for permitted types and size limits.'],
 ['Pair dimensions with material','For a factory-made wrought BW elbow, ASME B16.9 covers geometry and other fitting requirements. ASTM A234 WPB is one carbon steel material example. For a forged socket elbow, investigate B16.11 and the applicable forging specification.']
 ],
 tool:'decode2',
 example:'A drawing calls for a 90° long-radius elbow. A supplier offers a short-radius elbow of the same grade and size. Its end positions will differ. Check the layout, stress requirements and project class before accepting a change.',
 remember:'An end type, a shape and a material are separate decisions. A matching grade cannot fix an incompatible connection.',
 refs:'b9 b11 b25 A234 A403 A105',
 quiz:[
 ['Which standard is the starting point for a forged socket-weld elbow?','ASME B16.11','ASME B36.10','ASME B16.5','B16.11 addresses forged socket and threaded fittings. B36.10 gives pipe dimensions.'],
 ['What does WPB identify in ASTM A234 WPB?','A fitting material grade','A bend angle','The pressure in bar','WPB is the grade. State the angle and geometry in the fitting description.']
 ]
},
{
 title:'Build a flanged joint',
 intro:'A jar lid works because its shape matches the jar and a seal is squeezed between them. A flanged joint also needs compatible geometry, a suitable seal and controlled clamping.',
 ideas:[
 ['Flanges','A **weld neck** flange has a tapered neck that butt-welds to pipe. Check its bore against the pipe wall. **RF** means raised face. **FF** means flat face. A ring-type joint, **RTJ**, uses a groove and a matching metal ring.'],
 ['Gasket','Check the facing, size, class, gasket style and materials. For a spiral-wound gasket, the metal winding, filler and rings may each have a separate requirement. A coloured ring is only a clue.'],
 ['Bolting','A **stud** is a threaded rod. Nuts draw the flanges together. A193 B7 studs with A194 2H nuts are one possible pairing. The project specifies suitability, thread, dimensions, finish and assembly controls.']
 ],
 tool:'decode3',
 example:'Two flanges both read NPS 4 Class 150. One has a raised face and the other has an RTJ groove. Their gasket arrangements differ. Stop the comparison and verify the matching joint design.',
 remember:'The flange material, pressure class, connection style and facing are four different fields. Keep the gasket and bolting as separate items in the take-off.',
 refs:'b16 b47 b20 s10 A193 A194 A320 grade',
 quiz:[
 ['Which part does ASTM A194 Grade 2H describe?','Nut','Spiral-wound gasket','Flange bore','A194 covers nuts. B7 in the example belongs to the A193 stud.'],
 ['Why check a weld neck flange bore against the pipe schedule?','The inside openings and weld ends need to match the design','It gives the nut grade','It sets the fluid temperature','A change in pipe wall changes the opening and may affect preparation of the joint.']
 ]
},
{
 title:'What does a valve grade tell you?',
 intro:'A valve is an assembly. Reading the metal grade on the body is like reading the material of a door frame. You still know little about the moving parts or seals.',
 ideas:[
 ['Start with the job','A gate valve is often used to isolate a line. A check valve aims to prevent reverse flow. A control valve adjusts flow. Confirm what the process needs before comparing materials.'],
 ['Separate body, trim and seals','The **body** contains pressure. **Trim** refers to specified working parts inside the valve. A **seat** provides a sealing surface. Packing seals around a moving stem. These parts can have different temperature and chemical limits.'],
 ['Read the data sheet','Check valve type, pressure rating, end connections, body, trim, seats, packing, operator and required tests. ASME B16.34 covers applicable valves. API 600 and API 598 address different product and test questions when specified.']
 ],
 tool:'decode4',
 example:'A valve body says A216 WCB. That identifies a carbon steel casting grade. It leaves unanswered whether the seat resists a cleaning chemical and whether the required leakage test passed.',
 remember:'A grade on the outside describes only the identified part. Obtain the full material list, pressure and temperature limits and specified test evidence.',
 refs:'A216 A351 A352 b34 valvest s2',
 quiz:[
 ['A216 WCB on the body establishes which fact?','The stated body casting grade','All internal materials','The valve passed every test','The body is one component. Check the trim, seats and reports separately.'],
 ['Which document concerns valve inspection and tests when invoked?','API 598','ASTM A106','ASME B16.25','API 598 addresses valve inspections and tests. A106 is a pipe specification, and B16.25 addresses welding ends.']
 ]
},
{
 title:'Turn a drawing into an order',
 intro:'You receive a drawing for a cooling-water line. Before counting parts, make sure you can tell the supplier exactly which parts to count.',
 ideas:[
 ['Read the inputs','Use the approved P&ID and project legend to identify the line. Read the line list for the fluid, design pressure, temperature range, piping class and special requirements. Check the latest approved revisions and any class breaks.'],
 ['Measure and count','Use the approved isometric drawing or model for lengths and quantities. An **isometric** shows a pipe run in a three-dimensional view with dimensions. A P&ID mainly shows connections and function. It usually cannot supply a reliable cut length.'],
 ['Write each item in full','A **material take-off**, or MTO, lists the quantities. A **bill of quantities**, or BOQ, groups items for pricing or contract measurement. Keep items with different grades, sizes, walls, ends, tests or units separate.']
 ],
 table:[['Teaching take-off','Description excerpt','Quantity'],['Pipe','NPS 4, Sch 40, A106 Gr B, SMLS','12 m'],['Elbow','90° LR, BW, NPS 4, Sch 40, A234 WPB','2 pieces'],['Flange','WN RF, NPS 4, Class 150, A105, Sch 40 bore','2 pieces']],
 example:'Two runs on an isometric require 5 m and 7 m of the exact same pipe. The net take-off is 12 m. Keep purchase lengths, waste and allowances separate according to project rules. Check the two flange connections separately for gasket and bolting quantities.',
 remember:'This short list is an extract. Complete the order with standards, editions, end preparation, quantities, inspection, certificates and all project notes before issue.',
 refs:'codes a106 b10m b9 A234 b16 A105',
 quiz:[
 ['Which drawing is most useful for pipe lengths?','A dimensioned isometric','A process flow sketch','A P&ID symbol legend','The isometric or approved model gives dimensions, while the P&ID primarily shows function and connectivity.'],
 ['Two otherwise identical pipes have different schedules. How do you count them?','Keep separate descriptions and quantities','Merge them by outside diameter','Ignore the wall until delivery','Schedules identify different wall requirements and can change the purchase item.']
 ]
},
{
 title:'Match a certificate to the metal',
 intro:'The right test results on the wrong certificate do not prove what arrived. Follow the identity of the item from the order to the physical marking and then to the report.',
 ideas:[
 ['Trace the metal','A **heat number** identifies a melt of metal. Match the item marking, mill identity, heat and any lot or test number to the material test certificate or report, called an MTC or MTR. A cut piece needs controlled traceability too.'],
 ['Read the test evidence','Check specification, grade, size, manufacturing route, heat treatment, chemical composition, strength and any required impact, examination or pressure test records. Match the units and acceptance rules to the order.'],
 ['Check who validated it','Under EN 10204, Type 3.1 includes specific test results validated by the manufacturer’s authorised inspection representative independent of production. Type 3.2 adds validation by an authorised purchaser representative or an inspector designated under official rules.']
 ],
 tool:'trace',
 example:'A stainless pipe has the expected chromium, nickel and molybdenum on a conventional handheld XRF instrument. That method cannot establish the low carbon limit of 316L. Use the specified evidence and an appropriate method if further identification is required.',
 remember:'If the identity or evidence fails to match, put the item on hold under the project procedure. Ask quality staff to investigate. Never rewrite a marking to make it agree.',
 refs:'s9 en pmi bV bix',
 quiz:[
 ['Pipe heat H72, certificate heat H27. What is your first decision?','Hold for traceability review','Accept because the grade matches','Alter the marking','H72 and H27 identify different heats unless controlled evidence resolves the discrepancy.'],
 ['Can ordinary handheld XRF alone prove the low carbon limit of 316L?','No, it cannot measure carbon','Yes, if the pipe is polished','Yes, if it detects chromium','Confirm carbon using the specified documentation or a suitable carbon-capable method.']
 ]
},
{
 title:'Review a supplier’s offer',
 intro:'A supplier sends a low price and says the material is equivalent. Your role is to show exactly what matches, what differs and what evidence is missing.',
 ideas:[
 ['Compare one field at a time','Make a table of requirements and offers. Check standard and edition, grade, type, dimensions, class, end connections, service restrictions, inspection, certificates and quantities. Record missing details as open questions.'],
 ['Explain the consequence','If the grade changes, check suitability and traceability. A wall change affects bore and weight. A different flange face affects sealing. Even a stronger or more expensive material can introduce joining or corrosion issues.'],
 ['Document the decision','In a **technical bid evaluation**, list deviations and request written clarification. Route changes to the authorised engineers and quality team. Purchase against the approved final requirements and check again on delivery.']
 ],
 tool:'bid',
 example:'A useful review comment reads “The order requires ASTM A106 Grade B seamless pipe. The offer states ASTM A53 Type E Grade B. Please supply the specified pipe or submit a formal deviation with supporting data for review.”',
 remember:'Know where to stop. Oxygen, wet hydrogen sulfide, very cold duty and other hazardous services can impose additional controls. A general material table cannot establish their suitability.',
 refs:'a106 a53 b10m s9 s4 eiga',
 quiz:[
 ['The supplier says a change is equivalent. What evidence belongs in the review?','A field-by-field comparison and formal disposition','A lower price alone','A photograph of the finish','Record differences against the approved requirement and obtain the necessary technical approval.'],
 ['An oxygen line has the expected alloy. What remains important?','Oxygen-specific compatibility, cleanliness and ignition review','Only the paint colour','No further checks','Oxygen service requires specialist controls beyond material grade. Follow the applicable project and safety requirements.']
 ]
}
];
