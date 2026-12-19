var phase_distribution = require('phase_distribution');

module.exports = {
    
    run: function(){
        var name = "creep"+Game.time;
        Game.spawns['Spawn1'].spawnCreep([WORK, CARRY, MOVE], name, {
            memory: { phase: 'farmer',  target_id: '5bbcac1b9099fc012e634f1d'  } // фаза сразу, без вызова init
        });
    }
    
};