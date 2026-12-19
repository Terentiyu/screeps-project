
module.exports = {
    
    init: function(creep){
        creep.memory.target = creep.pos.findClosestByPath(FIND_SOURCES);
    },
    
    step: function(creep){
         if (creep.harvest(creep.memory.target) === ERR_NOT_IN_RANGE) {
            creep.moveTo(creep.memory.target);
        }
    }
    
};