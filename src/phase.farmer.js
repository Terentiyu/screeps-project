module.exports = {
    init: function(creep) {
        var sources = creep.room.find(FIND_SOURCES); // массив!
        if (!sources.length) return;

        // Простое распределение по кругу через Memory
        if (Memory.sourceIndex === undefined) Memory.sourceIndex = 0;
        var source = sources[Memory.sourceIndex % sources.length];
        Memory.sourceIndex++;

        creep.memory.target_id = source.id;
        console.log(creep + " targeting source " + source.id);
    },

    step: function(creep) {
        var target = Game.getObjectById(creep.memory.target_id);

        if (!(target instanceof Source)) {
            this.init(creep);
        }

        if (creep.harvest(target) == ERR_NOT_IN_RANGE) {
            creep.moveTo(target);
        }

        if (creep.store.getFreeCapacity(RESOURCE_ENERGY) == 0) {
            return "end";
        }
        return "continue";
    }
};