/**
 * Displays the authenticated employee's personal details on a cream-light card
 * with a navy/amber-ringed circular initials avatar and 2-column definition grid.
 */
const ProfileCard = ({ employee }) => {
  const firstInitial = employee.firstName ? employee.firstName.charAt(0).toUpperCase() : '';
  const lastInitial = employee.lastName ? employee.lastName.charAt(0).toUpperCase() : '';
  const initials = `${firstInitial}${lastInitial}` || 'EM';

  const profileRows = [
    { label: 'First Name', value: employee.firstName },
    { label: 'Last Name', value: employee.lastName },
    { label: 'Age', value: `${employee.age} years` },
    { label: 'Gender', value: employee.gender },
    { label: 'Phone Number', value: employee.phoneNumber },
    { label: 'Email', value: employee.email },
  ];

  return (
    <section className="profile-card" aria-label="Employee profile details">
      <div className="profile-card-header">
        <div className="avatar-circle" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h2 className="profile-name">
            {employee.firstName} {employee.lastName}
          </h2>
          <p className="profile-email">{employee.email}</p>
        </div>
      </div>

      <h3 className="profile-section-heading">Personal Information</h3>

      <dl className="profile-definition-grid">
        {profileRows.map((row) => (
          <div key={row.label} className="profile-definition-row">
            <dt className="profile-row-label">{row.label}</dt>
            <dd className="profile-row-value">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ProfileCard;
