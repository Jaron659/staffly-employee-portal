/**
 * GET /api/employees/me
 * Returns the authenticated employee's profile details (password excluded).
 */
const getMe = (req, res) => {
  const { id, firstName, lastName, age, gender, phoneNumber, email } = req.employee;

  return res.status(200).json({
    success: true,
    message: 'Employee profile fetched successfully',
    data: {
      id,
      firstName,
      lastName,
      age,
      gender,
      phoneNumber,
      email,
    },
  });
};

module.exports = {
  getMe,
};
