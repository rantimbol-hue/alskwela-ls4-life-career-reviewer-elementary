// Life and Career Skills stimuli v4.1.2
// Each display uses the same drawing instructions in the reviewer and PDF.
globalThis.ls4Figures = (() => {
  const blue = '#19597a';
  const teal = '#146b65';
  const white = '#ffffff';

  function table(title, rows) {
    const height = 44 + rows.reduce((sum, row) => sum + 13 + 16 * (row.length - 1), 0);
    return {
      width: 320, height,
      description: [title, ...rows.map(([key, ...lines]) => key + ': ' + lines.join(' '))].join('. '),
      draw({box, label}) {
        box(6, 5, 308, 32, blue);
        label(title, 16, 26, 14, true, white);
        let y = 37;
        rows.forEach(([key, ...lines], i) => {
          const h = 13 + lines.length * 16;
          box(6, y, 308, h, i % 2 ? '#f4f8fa' : '#e5eff6');
          label(key, 15, y + 19, 12, true, blue);
          lines.forEach((line, j) => label(line, 121, y + 19 + j * 16, 12));
          y += h;
        });
      }
    };
  }

  function sequence(title, steps) {
    return {
      width: 320, height: 41 + 33 * steps.length,
      description: [title, ...steps.map((step, i) => (i + 1) + '. ' + step)].join('. '),
      draw({box, label}) {
        label(title, 12, 24, 15, true, blue);
        steps.forEach((step, i) => {
          const y = 35 + 33 * i;
          if (i) box(24, y - 7, 3, 7, teal);
          box(12, y, 27, 26, teal);
          box(39, y, 269, 26, '#e6f3ef');
          label(String(i + 1), 22, y + 18, 13, true, white);
          label(step, 49, y + 18, 13);
        });
      }
    };
  }

  // Compact workplace scenes share the same coordinates in the quiz and PDF.
  const navy='#18354a', gold='#f7ba48', green='#34834e', mint='#e0f3eb',
    sky='#e3f1fa', clay='#b55834', tan='#f6d49a', red='#a93242', light='#91c7dc';
  function scene(g,type,x,y){
    const box=(u,v,w,h,c)=>g.box(x+u,y+v,w,h,c);
    const points=p=>p.map(([u,v])=>[x+u,y+v]);
    const line=(p,c=navy,w=2)=>g.path(points(p),{stroke:c,weight:w});
    const shape=(p,c)=>g.path(points(p),{fill:c,closed:true});
    const oval=(u,v,w,h,c)=>shape(Array.from({length:32},(_,i)=>
      [u+w*Math.cos(i*Math.PI/16),v+h*Math.sin(i*Math.PI/16)]),c);
    function plant(u,v){
      line([[u,v],[u,v-25]],green,3);
      oval(u-8,v-16,9,5,green);oval(u+7,v-24,8,5,teal);
      shape([[u-14,v],[u+14,v],[u+10,v+20],[u-10,v+20]],clay);
      box(u-16,v,32,5,navy);
    }
    function fish(u,v){
      shape([[u+8,v],[u+23,v-10],[u+23,v+10]],blue);
      oval(u,v,16,9,blue);oval(u-8,v-2,2,2,white);
      line([[u,v-6],[u+4,v],[u,v+6]],light);
    }
    function house(){
      box(-31,-5,62,33,tan);box(-21,2,16,26,clay);box(6,2,16,12,blue);
      shape([[-40,-5],[0,-32],[40,-5]],clay);
    }
    switch(type){
      case 'plant':
        plant(-19,3);plant(19,9);break;
      case 'bed':
        box(-39,-26,78,40,teal);box(-33,-19,31,17,white);box(2,-19,31,17,white);
        box(-42,2,84,24,blue);box(-42,2,84,7,light);
        for(const u of [-36,30])box(u,26,6,7,navy);break;
      case 'bread':
        oval(0,18,44,10,white);oval(0,0,38,20,clay);oval(0,-4,37,17,gold);
        for(const u of [-18,0,18])line([[u-3,-14],[u+4,-2]],tan,5);break;
      case 'pipe':
        line([[-40,-21],[5,-21],[5,20],[40,20]],blue,16);
        line([[-40,-24],[8,-24],[8,17],[40,17]],light,4);
        for(const u of [-24,23])box(u,u<0?-33:8,8,24,navy);break;
      case 'pc':
        box(-39,-31,78,50,navy);box(-34,-26,68,39,white);box(-5,18,10,8,navy);box(-23,26,46,5,blue);
        box(-34,-26,68,9,teal);box(-28,-11,17,17,gold);
        for(const v of [-10,-3,4])box(-5,v,31,3,blue);break;
      case 'fish':
        box(-44,-29,88,60,light);fish(-14,-13);fish(8,12);
        for(const u of [-38,-32,35])line([[u,30],[u+4,19],[u-2,9]],teal,3);break;
      case 'coast':
        box(-44,-32,88,64,light);oval(23,-17,10,10,gold);box(-44,2,88,30,blue);
        shape([[-39,-3],[13,-3],[6,9],[-29,9]],clay);
        shape([[-15,-29],[-15,-5],[-34,-5]],white);
        shape([[-44,31],[44,13],[44,32]],tan);break;
      case 'meal':
        oval(0,0,35,35,navy);oval(0,0,32,32,white);oval(0,0,26,26,tan);
        oval(-10,4,12,10,green);oval(10,-7,10,9,clay);oval(8,11,8,6,gold);
        line([[-42,-22],[-42,25]],navy,3);oval(-42,-19,5,8,navy);break;
      case 'home':house();break;
      case 'storm':
        house();shape([[-17,-27],[-4,-31],[-6,-12],[3,-14],[1,-4],[-10,-9]],sky);
        for(const u of [-38,-26,22,34])line([[u+5,-34],[u,-23]],blue,2);break;
      case 'shelf':
        box(-38,-31,76,62,clay);box(-32,-25,64,50,tan);
        for(const v of [-11,7])box(-32,v,64,5,clay);break;
      case 'shirt':
        shape([[-13,-31],[-40,-19],[-33,0],[-21,-5],[-21,31],[21,31],[21,-5],[33,0],[40,-19],[13,-31]],blue);
        shape([[-13,-31],[0,-14],[13,-31]],white);
        for(const v of [-6,4,14])oval(0,v,2,2,white);break;
      case 'banana':
        for(const i of [0,1,2]){
          const a=i*10-12;
          shape([[-39,a-8],[-20,a+1],[5,a+2],[26,a-11],[31,a-22],[38,a-19],[29,a],[9,a+12],[-18,a+12],[-34,a+5]],i===1?'#e69924':gold);
          box(31,a-23,7,6,green);
        }break;
      case 'rice':
        oval(22,-20,12,12,gold);
        for(const u of [-24,0,24]){
          line([[u,32],[u-3,-12],[u-12,-25]],green,3);
          for(let j=0;j<4;j++)oval(u-11+j*2,-24+j*5,5,3,'#ca8419');
          shape([[u,32],[u+15,-4],[u+11,18]],green);
        }break;
      case 'soap':
        for(const [u,v,c] of [[-12,-12,teal],[12,12,clay]]){
          box(u-26,v-11,52,24,c);box(u-11,v-11,22,24,tan);oval(u,v,6,6,white);
        }break;
      case 'flowers':
        for(const [u,v] of [[-23,-9],[0,-21],[23,-7]]){
          line([[0,32],[u,v]],green,3);
          for(let j=0;j<6;j++)oval(u+9*Math.cos(j*Math.PI/3),v+9*Math.sin(j*Math.PI/3),6,6,red);
          oval(u,v,6,6,gold);
        }break;
      case 'bag':
        line([[-18,-4],[-18,-29],[18,-29],[18,-4]],clay,5);
        shape([[-31,-10],[31,-10],[38,30],[-38,30]],teal);box(-17,0,34,20,tan);break;
      case 'bike':
        for(const u of [-27,27]){oval(u,12,18,18,navy);oval(u,12,14,14,white)}
        line([[-27,12],[-11,-12],[3,12],[-27,12]],clay,4);
        line([[3,12],[17,-12],[-11,-12]],clay,4);
        line([[27,12],[15,-20],[24,-20]],navy,3);box(-22,-18,17,5,navy);break;
      case 'paper':
        box(-32,-32,48,60,light);box(-23,-27,51,60,white);box(-13,-17,30,5,teal);
        for(const v of [-5,3,11,19])box(-13,v,30,2,blue);
        line([[26,26],[40,-20]],gold,6);break;
      case 'tools':
        oval(-3,6,32,25,gold);box(-4,-23,7,26,clay);box(-39,15,74,7,navy);
        box(-34,26,67,8,tan);
        for(let i=0;i<9;i++)box(-31+i*7,26,2,i%2?3:6,navy);break;
      case 'water':
        oval(19,-17,14,14,gold);
        box(-25,-31,20,12,navy);box(-32,-19,34,52,blue);
        box(-29,-14,28,44,light);box(-29,0,28,30,teal);break;
      case 'clock':
        oval(0,0,34,34,navy);oval(0,0,30,30,white);
        for(const [u,v] of [[0,-24],[24,0],[0,24],[-24,0]])oval(u,v,2,2,blue);
        g.label('?',x-9,y+11,31,true,teal);break;
    }
  }

  function notice(title,art,lines,tag){
    const height=58+Math.max(94,lines.length*19+10)+(tag?32:0);
    return {width:320,height,description:[title,...lines,tag].filter(Boolean).join(' '),
      draw(g){
        g.box(4,4,312,height-8,sky);g.box(4,4,312,34,navy);
        g.box(4,4,6,34,gold);g.label(title,18,27,15,true,white);
        const mid=(height+38-(tag?32:0))/2;
        scene(g,art,58,mid);
        g.box(111,48,196,2,teal);
        lines.forEach((s,i)=>g.label(s,113,70+i*19,14));
        if(tag){
          g.box(4,height-36,312,32,teal);
          g.label(tag,14,height-15,13,true,white);
        }
      }};
  }

  function logbook(title,columns,foot){
    return {width:320,height:158,description:[title,...columns.map(([name])=>name),foot].join('. '),draw(g){
      g.box(5,5,310,148,sky);g.box(5,5,310,31,navy);
      g.label(title,15,26,15,true,white);
      g.box(12,44,296,79,white);
      let x=12;
      columns.forEach(([name,w])=>{
        g.box(x,44,w-1,26,teal);g.label(name,x+5,62,12,true,white);
        g.box(x,70,1,53,light);x+=w;
      });
      for(const y of [87,105,122])g.box(12,y,296,1,light);
      g.label(foot,13,144,13,true,navy);
    }};
  }

  const workplace=[
    [1,table('Backyard herb stall | Self-review',[
      ['My plan','Open a stall to sell herbs'],['Selling','I feel confident.'],['Orders','I often forget them.'],['Spending','I spend money before','buying supplies.']])],
    [2,notice('Help wanted   /   Vegetable plots','plant',['Help grow seedlings.','Prepare the soil.','Care for vegetable plots.'])],
    [3,notice('Mara’s sales notebook','plant',['I want to earn money','selling vegetable seedlings.','I listed the number of','trays I hope to sell.'],'By the end of this month')],
    [4,notice('Small hotel   /   Cathy’s duties','bed',['Prepare rooms for guests.','Follow the hotel’s','cleanliness standards.'])],
    [5,table('Ella’s career profile',[['Interest','Working with tools'],['Career choice','Residential electrical','installation'],['Experience','Has yet to use electrical','equipment safely']])],
    [6,notice('Bakery opening','bread',['Explain our products','politely to school','canteen buyers.'],'Dina enjoys talking and listening to people.')],
    [7,notice('Around the barangay','plant',['Many farms grow','vegetables here.','A new trading area','has opened for vegetables.'])],
    [10,notice('Home service   /   Work order','pipe',['Install water pipes','in local homes.','Repair existing pipes.'])],
    [13,table('Community event | Registration desk',[['Printed forms','None left'],['Still available','Blank paper and','working pens']])],
    [14,notice('Lito’s personal development plan','pc',['My goal','“Improve my computer','typing skills.”'])],
    [15,logbook('Repair shop | New digital job card',[['Job',86],['Repair needed',121],['Status',89]],'Joel studies the new recording system.')],
    [16,notice('Learning center   /   Service tasks','pc',['Technician’s duties','Set up routers.','Maintain computers.'])],
    [18,notice('Hiring   /   Computer service assistant','pc',['Applicants need these','skills for the role.','Handle parts safely.','Troubleshoot basic faults.'])],
    [19,notice('Seaside barangay','coast',['More visitors are coming.','The number of local','fishers is growing too.'])],
    [20,sequence('Community baker’s workday',['Arrives on time','Follows the work schedule','Finishes orders before closing'])],
    [21,logbook('School supply shop | Many orders',[['Task',104],['Urgency',83],['Time estimate',109]],'Due tomorrow. Urgent tasks listed first.')],
    [25,logbook('Uniform repairs | Afternoon log',[['Job',58],['Uniforms repaired',132],['Time spent',106]],'The sewing helper fills this in every day.')],
    [27,{width:320,height:166,description:'Examples of uneven banana-chip packets. The learner continues practicing after several uneven batches.',draw(g){
      g.box(4,4,312,158,sky);g.box(4,4,312,32,navy);
      g.label('Banana chips   /   Packaging practice',15,26,15,true,white);
      for(const [x,h] of [[35,41],[127,60],[219,49]]){
        g.box(x,46,66,72,white);g.box(x,118-h,66,h,tan);
        g.box(x,46,66,5,teal);g.box(x,113,66,5,teal);
        for(let j=0;j<6;j++)g.box(x+9+j%3*18,89+Math.floor(j/3)*12,12,7,clay);
      }
      g.label('After several uneven batches, the learner',12,137,14);
      g.label('keeps practicing.',12,155,14);
    }}],
    [28,notice('New work schedule','clock',['Afternoon shift','Start time   ?','I received the schedule,','but I am unsure when','my shift starts.'])],
    [29,notice('Family fishpond','fish',['Raise tilapia in a','small pond.','Sell mature fish','at the market.'])],
    [31,notice('Town restaurants','meal',['Several small restaurants','prepare meals for','workers and travelers.'])],
    [32,sequence('Seedling trial | Farmer’s notes',['Try a new arrangement','Record the results','Notice too little sunlight','Change the arrangement'])],
    [33,table('Local repair shop | Applicant review',[['Shop needs','Repair appliances and','speak with clients'],['Sam’s strength','Small appliance repairs'],['Sam’s concern','Feels nervous explaining','repair estimates']])],
    [34,notice('Alma’s handmade bag order','bag',['Promised for Friday','Extra practice was needed.','Alma finished every bag','by the agreed date.'])],
    [36,notice('After the typhoon','storm',['The store roof is damaged.','The owner cleans up','safely, seeks help and','prepares to reopen.'])],
    [37,notice('Nico’s weekend bicycle wash','bike',['Before opening','1. List materials needed.','2. Write down the tasks','    in the order I will','    do them.'])],
    [38,table('Stock order | Week 1 review',[['Sales','Strong'],['Next order','Double the stock'],['Sales by product','Not checked'],['Cash remaining','Not checked']])],
    [39,notice('Local construction update','home',['Many homes are being','built in the community.','Trained carpenters are','in short supply.'])],
    [40,sequence('Repair assistant’s incident report',['A machine makes a new sound','The assistant stops using it','Reports it before continuing'])],
    [42,notice('Neighborhood food shop','bread',['Worker’s duties','Bake bread.','Prepare snacks','for customers.'])],
    [43,notice('Beginner plumbing workshop','pipe',['Orientation topics','Tape measures','Pipe fittings','Basic safety practices'])],
    [44,notice('Home service   /   Work record','home',['After a safety inspection,','the worker repairs wiring','and replaces damaged','switches in the house.'])],
    [48,notice('Personal development plan','paper',['My goal','“Improve my ability','to write business letters.”'])],
    [49,sequence('Canteen lunch update',['The delivery arrives late','The usual lunch cannot be made','The manager approves a new meal','Use ingredients already on hand'])],
    [50,notice('Job fair   /   Vegetable nursery','plant',['Assistant needed','Care for seedlings safely.','Keep basic records.'])],
    [51,table('Draft plan | Gardening service',[['Aim','Work while studying'],['First purchase','Buy expensive tools now'],['Client research','None'],['Budget','Not prepared']])],
    [52,notice('Garment shops in town','shirt',['Business is thriving.','Workers say good','sewing machine repair','services are hard to find.'])],
    [53,logbook('Cooperative | Inventory spreadsheet',[['Item',118],['Quantity',90],['Notes',88]],'Create the sheet and help staff use it.')],
    [54,notice('Hotel hiring   /   Entry-level role','bed',['Prepare guest rooms.','Replace linens.','Keep hotel areas clean.'])],
    [55,table('Community exhibit | Team notes',[['Team','Three learners'],['Assignments','Divide the tasks'],['Updates','Share progress regularly']])],
    [57,table('Two workers on the same farm',[['Worker 1','Grows vegetables'],['Worker 2','Repairs the irrigation','pump and metal frame']])],
    [61,notice('Rice farm   /   Daily work','rice',['Plant rice.','Tend the crops.','Monitor the harvest.'])],
    [62,notice('Customer receipt   /   Correction','paper',['“I made a calculation','error on your receipt.','I am correcting it now.”'],'Message from the community worker')],
    [63,notice('Travel service   /   Help wanted','coast',['Assist guests.','Explain schedules.','Respond politely','to inquiries.'])],
    [67,notice('Order request   /   Carpenter','shelf',['Three wooden shelves','Before accepting, check','available materials,','work hours and the','delivery deadline.'])],
    [69,notice('Workers needed regularly','rice',['Many local farmers in','the barangay hire help','to prepare the soil','and harvest crops.'])],
    [70,notice('Skills in practice','pc',['A learner studies how to','build simple websites','and fix common','software errors.'])],
    [71,table('Two workers in the same shop',[['First worker','Makes uniforms on','sewing machines'],['Second worker','Builds shelves and','cabinets for the shop']])],
    [72,notice('Local flower stall','flowers',['The vendor believes in','her flowers but struggles','to convince buyers who','do not know local blooms.'])],
    [74,notice('Career plan   /   Aquaculture','fish',['Experience so far','Only household','appliance repairs.'],'I can enroll in one introductory course now.')],
    [75,table('Entrepreneur | Performance notes',[['New ideas','Praised for innovation'],['Deadlines','Repeatedly missed'],['Response','Blames coworkers']])],
    [76,sequence('School garden | Rainy day',['Heavy rain stops outdoor planting','The team sorts seeds instead','The team cleans tools safely'])],
    [79,table('Two jobs in one restaurant',[['Technician','Repairs the computer','cash register'],['Cook','Prepares meals for guests']])],
    [80,notice('Workshop   /   Helper needed','shelf',['Measure wood.','Cut pieces under','supervision.','Assemble a simple shelf.'])],
    [82,notice('Computer shop   /   Service aide','pc',['Entry-level duties','Label parts.','Update records.','Report technical problems.'])],
    [84,notice('Community project proposal','banana',['Local leaders want to','start a small food','processing program','using bananas grown','in the community.'])],
    [85,notice('Home soap business   /   Sales note','soap',['“Sell 25 soap bars','this Saturday.”'],'Written before preparing supplies')],
    [87,notice('Digital skills   /   My plan','pc',['What I need','Materials','Internet access','Training schedule'])],
    [88,notice('Market vendor’s routine','water',['Works reasonable hours.','Rests in extreme heat.','Drinks enough water','during work.'])],
    [89,notice('Staff message   /   Meeting update','paper',['From your supervisor','“Our meeting has moved','to a new time.”','Previous time    9 am','Revised time    10 am'],'Sample schedule')],
    [90,logbook('Recycled notebooks | Sales log',[['Market day',88],['Notebook type',110],['Customers',98]],'Record buyers of each type every market day.')],
    [58,{width:320,height:197,description:'A learner shows local sellers sample phone edits of a bag, first small and then framed more closely. She explains that clear images help buyers see products online.',draw(g){
      g.box(4,4,312,189,sky);g.box(4,4,312,32,navy);
      g.label('Phone photo editing   /   Sample',16,26,15,true,white);
      for(const [x,k,title] of [[82,0.54,'Original'],[238,1,'Edited']]){
        g.box(x-60,43,120,78,navy);g.box(x-56,47,112,70,white);
        scene({box:(u,v,w,h,c)=>g.box(x+k*u,82+k*v,k*w,k*h,c),
          path:(p,opt)=>g.path(p.map(([u,v])=>[x+k*u,82+k*v]),opt)},'bag',0,0);
        g.label(title,x-23,138,13,true,teal);
      }
      g.label('A learner tells local sellers how clear',14,160,14);
      g.label('photos help buyers see products online.',14,180,14);
    }}],
    [66,{width:320,height:183,description:'The snack seller is persuasive but gets repeated late delivery complaints. The delivery records show accepted orders that overlap. Schematic without clock times.',draw(g){
      g.box(4,4,312,175,sky);g.box(4,4,312,32,navy);
      g.label('Snack orders   /   Delivery schedule',14,26,15,true,white);
      g.label('Accepted orders   /   Sample time slots',15,56,13,true);
      for(const [i,x,c] of [[0,99,blue],[1,168,teal]]){
        g.label('Order '+(i+1),14,80+i*27,14,true);g.box(x,65+i*27,126,19,c);
      }
      for(const x of [168,225])for(let y=61;y<117;y+=6)g.box(x,y,1,3,navy);
      g.label('The seller is persuasive, but customers',14,139,14);
      g.label('often complain about late deliveries.',14,160,14);
    }}],
  ];

  return new Map([
    ...workplace.map(([number,display])=>['LS4-ELEM-'+String(number).padStart(3,'0'),display]),
    ['LS4-ELEM-008', table('Community livelihood survey', [
      ['Training goal', 'Create jobs quickly'],
      ['Phone repairs', 'Strong demand for repairs,', 'few trained technicians'],
      ['Catering', 'Limited demand for new', 'catering services']
    ])],
    ['LS4-ELEM-009', table('Baking practice plan', [
      ['Goal', 'Improve baking skills'],
      ['Timeframe', 'Two months'],
      ['Practice', 'One recipe every weekend']
    ])],
    ['LS4-ELEM-011', table('Ben’s personal development plan', [
      ['Goal', 'Become a skilled electrician', 'next week'],
      ['Training so far', 'None'],
      ['Tools on hand', 'None'],
      ['Where to learn', 'Undecided']
    ])],
    ['LS4-ELEM-012', sequence('Community workshop lineup', [
      'Fix desktop computers', 'Plant vegetables', 'Prepare packed lunches', 'Repair wooden doors'
    ])],
    ['LS4-ELEM-017', table('Municipal survey findings', [
      ['Repair shops', 'More shops are opening'],
      ['Workers', 'Few have training in safe', 'electrical repair']
    ])],
    ['LS4-ELEM-022', table('Two tricycle operators', [
      ['Earnings', 'Both earn similar amounts'],
      ['First operator', 'Sets aside money for repairs'],
      ['Second operator', 'Spends nearly all earnings', 'and borrows when tires', 'wear out']
    ])],
    ['LS4-ELEM-030', table('Community job fair', [
      ['Opening 1', 'Bakery assistant'], ['Opening 2', 'Catering worker'],
      ['Opening 3', 'Aquaculture helper'], ['Opening 4', 'Software support aide'],
      ['Opening 5', 'Carpenter']
    ])],
    ['LS4-ELEM-035', table('Job requirements and preparation', [
      ['Role X', 'Computer troubleshooting', 'and customer communication'],
      ['Role Y', 'Food handling and', 'kitchen hygiene'],
      ['Applicant', 'Computer repair experience,', 'no food safety training']
    ])],
    ['LS4-ELEM-045', table('Work at a farm tour business', [
      ['Bookings', 'Take reservations online'],
      ['Farm', 'Grow vegetables'],
      ['Meals', 'Prepare food for guests'],
      ['Construction', 'Build wooden stalls']
    ])],
    ['LS4-ELEM-056', table('Tess’s personal development plan', [
      ['Goal', 'Improve computer skills'], ['Practice', 'Every week'],
      ['Resource', 'Free training center'], ['Success measure', 'To be decided']
    ])],
    ['LS4-ELEM-059', table('Applicant comparison', [
      ['Technical test', 'Both earned the same score'],
      ['First applicant', 'Reports mistakes openly', 'and asks for feedback'],
      ['Second applicant', 'Hides errors to appear', 'more experienced']
    ])],
    ['LS4-ELEM-060', table('One barangay workshop to fund', [
      ['Residents', 'The council asks about', 'gaps in local skills'],
      ['Employers', 'The council checks nearby', 'job openings']
    ])],
    ['LS4-ELEM-065', table('New farmers’ market survey', [
      ['Market needs', 'Packaging and food stalls'],
      ['Crop growing', 'Many residents know the basics'],
      ['Food handling', 'Few know safe practices'],
      ['Funding', 'One starter training course']
    ])],
    ['LS4-ELEM-068', table('Trainee task list', [
      ['All three tasks', 'Finish before noon'],
      ['Pack orders', 'Before noon'],
      ['Submit report', 'Earliest deadline'],
      ['Clean work area', 'Before noon']
    ])],
    ['LS4-ELEM-073', sequence('Community business training roster', [
      'Manage online orders', 'Raise fish', 'Sew uniforms', 'Repair motorcycles'
    ])],
    ['LS4-ELEM-077', table('District workshop planning', [
      ['Interviews', 'Strong demand for hotel', 'housekeeping'],
      ['Local providers', 'Applicants lack basic', 'service skills']
    ])],
    ['LS4-ELEM-078', table('Leo’s personal development plan', [
      ['Goal', 'Get a food-service job'], ['Timeframe', 'One month'],
      ['Planned steps', 'Practice recipes'],
      ['Hygiene training', 'No sessions planned'],
      ['Safety training', 'No sessions planned']
    ])],
    ['LS4-ELEM-083', table('Rica’s practice plan', [
      ['Goal', 'Improve how I speak', 'with customers'],
      ['Activity', 'Weekly role-play'], ['Mentor’s role', 'Observe my practice']
    ])]
  ]);
})();
