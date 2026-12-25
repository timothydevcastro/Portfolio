// One scroll gesture moves one screen. After a screen opens, the rest of that
// gesture is ignored until the wheel or trackpad pauses.
const arrival={
 at:-Infinity,last:-Infinity,settled:true,
 start(){this.at=performance.now();this.settled=false},
 // Call once for every wheel event. Returns true when a new gesture may count.
 accept(e){
  const pause=e.timeStamp-Math.max(this.last,this.at)
  this.last=e.timeStamp
  if(!this.settled&&e.timeStamp-this.at>650&&pause>130)this.settled=true
  return this.settled
 }
}
