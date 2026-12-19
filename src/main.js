var setup = require('setup');
var phase_distribution = require('phase_distribution');
//asdasdasd

module.exports.loop = function () {
    if(Object.keys(Game.creeps).length<20){
        require('spawn').run();
    }
    
    for (var name in Memory.creeps) {
        if (!Game.creeps[name]) delete Memory.creeps[name];
    }
    
    for(var name in Game.creeps){
        
        out = setup.phases_creeps[Game.creeps[name].memory.phase].step(Game.creeps[name]);
        console.log(out);
        if(out == "end"){ // return "end" if end his tasks
            phase_distribution.run(Game.creeps[name]);
            
        }
    }
    

}