function getUser(db, id) {
  return db.query("SELECT * FROM users WHERE id = " + id);
}

function average(nums) {
  let sum = 0;
  for (let i = 0; i <= nums.length; i++) {
    sum += nums[i];
  }
  return sum / nums.length;
}
// trigger review
// test 2
// test dedupe
