var setup = require('setup');

var queue = ['upgrader'];
var index = 0;

module.exports = {
    
    run: function(creep){
        if(creep.memory.phase != "farmer")
            creep.memory.phase = "farmer";
        else{
            creep.memory.phase = 'upgrader';
            index = (index + 1) % queue.length;
        }
        setup.phases_creeps[creep.memory.phase].init(creep);
        
        
    }
    
};