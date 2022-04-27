/**
 * @returns current time in Unix epoch timestamp format (seconds)
 */
 function getCurrentUnixTimestamp(): number {
  return Math.ceil(new Date().getTime() / 1000);
}

function getCurrentUnixDate(): number {
  const now = new Date()
  return Math.ceil(new Date(now.getFullYear(), now.getMonth(), now.getDate()).valueOf() / 1000)
}
  
function getCurrentUnixMonth(): number {
  const now = new Date()
  return Math.ceil(new Date(now.getFullYear(), now.getMonth()).valueOf() / 1000)
}

export { getCurrentUnixTimestamp, getCurrentUnixDate, getCurrentUnixMonth };
