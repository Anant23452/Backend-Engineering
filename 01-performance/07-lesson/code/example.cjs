for (const arrivals of [50,90,95,100]) {
  const capacity = 100
  console.log(arrivals, arrivals < capacity
    ? 1000 / (capacity-arrivals) : 'unstable')
}
