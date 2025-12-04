
function isValid(date) {
  if (typeof date === 'number') {
    date = new Date(date);
  }
  return date instanceof Date && !isNaN(date.getTime());
}


function isAfter(date1, date2) {
  if (!isValid(date1) && !isValid(date2)) return false
  return date1 > date2
}

function isBefore(date1, date2) {
  if (!isValid(date1) && !isValid(date2)) return false
  return date1 < date2

}

function isFuture(date) {
  if (!isValid(date)) return false
  const now = new Date();
  return date.getTime() > now.getTime();

}

function isPast(date) {
   if (!isValid(date)) return false
  const now = new Date();
  return  date.getTime() < now.getTime();
}

