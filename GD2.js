const pubsub = (function () {
  const topics = {};
  let uid = 0;

  return {
    subscribe(topic, func) {
      const token = ++uid;
      if (!topics[topic]) {
        topics[topic] = [];
      }
      topics[topic].push({ token, func });
      return token;
    },
    unsubscribe(token) {
      let dihapus = false;
      for (const topic of Object.keys(topics)) {
        const beforeLength = topics[topic].length;
        topics[topic] = topics[topic].filter((sub) => sub.token !== token);
        if (topics[topic].length < beforeLength) {
          dihapus = true;
        }
      }
      return dihapus;
    },
    publish(topic, data) {
      if (!topics[topic] || topics[topic].length === 0) {
        return 0;
      }
      const subscribers = [...topics[topic]];
      for (const sub of subscribers) {
        sub.func(topic, data);
      }
      return subscribers.length;
    },
  };
})();


const tAni = pubsub.subscribe("olahraga", (t, d) => console.log(`Ani menerima [${t}]: ${d}`));
const tBudi = pubsub.subscribe("olahraga", (t, d) => console.log(`Budi menerima [${t}]: ${d}`));
const tCitra = pubsub.subscribe("teknologi", (t, d) => console.log(`Citra menerima [${t}]: ${d}`));

console.log("Terkirim ke:", pubsub.publish("olahraga", "Indonesia menang 2-0"));
console.log("Terkirim ke:", pubsub.publish("teknologi", "Rilis Node.js terbaru"));
console.log("Unsubscribe Budi:", pubsub.unsubscribe(tBudi));
console.log("Terkirim ke:", pubsub.publish("olahraga", "Final digelar besok"));
console.log("Terkirim ke:", pubsub.publish("kuliner", "Resep baru"));
console.log("Unsubscribe Budi lagi:", pubsub.unsubscribe(tBudi));