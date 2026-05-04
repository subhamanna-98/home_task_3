


const roles = {
  admin: [
    "create_record",
    "read_record",
    "update_record",
    "delete_record"
  ],
  manager: [
    "create_record",
    "read_record",
    "update_record"
  ],
  employee: [
    "create_record",
    "read_record"
  ]
};

module.exports = roles;