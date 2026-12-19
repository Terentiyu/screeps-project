
module.exports = {
    
    init: function(creep){
        creep.memory.target_id = creep.room.controller.id;
    },
    
    step: function(creep){
        var target = Game.getObjectById(creep.memory.target_id);
        
        if (creep.store.getUsedCapacity() == 0) return "end";
        
        if (creep.upgradeController(target) === ERR_NOT_IN_RANGE) {
            creep.moveTo(target);
        }
        return "continue";
    }
    
};