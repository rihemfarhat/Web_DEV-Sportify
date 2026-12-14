import React, { useState } from "react";
import '../style/ProfilePage.css';
import siwarImage from '../assets/images/siwar.jpg'; // Importez votre image


const ProfilePage = () => {
  const [user, setUser] = useState({
    name: "siwar Ben Ammar",
    email: "siwar.benammar@supcom.tn",
    age: 24,
    gender: "Female",
    goal: "Weight Loss",
    caloriesToday: 1450,
    dailyCalorieGoal: 1800,
    fitnessLevel: "Intermediate",
    preferredSports: ["Yoga", "Running", "Swimming"],
    avatarUrl: siwarImage,
    height: 165,
    weight: 62,
    memberSince: "2024-03-15"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ ...user });
  const [activeTab, setActiveTab] = useState('profile');

  const progressPercent = Math.min(
    (user.caloriesToday / user.dailyCalorieGoal) * 100,
    100
  );

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setUser(editForm);
    setIsEditing(false);
  };

  const handleSportAdd = () => {
    const newSport = prompt("Add a new sport:");
    if (newSport) {
      setEditForm(prev => ({
        ...prev,
        preferredSports: [...prev.preferredSports, newSport]
      }));
    }
  };

  const handleSportRemove = (sportToRemove) => {
    setEditForm(prev => ({
      ...prev,
      preferredSports: prev.preferredSports.filter(sport => sport !== sportToRemove)
    }));
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  const renderProfileTab = () => (
    <div className="profile-content">
      <div className="profile-header">
        <img src={user.avatarUrl} alt="Profile" className="profile-avatar" />
        <div className="profile-info">
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={editForm.name}
              onChange={handleEditChange}
              className="edit-input"
            />
          ) : (
            <h2>{user.name}</h2>
          )}
          <p className="email">{user.email}</p>
          <p className="member-since">Member since: {user.memberSince}</p>
        </div>
      </div>

      <div className="profile-details">
        <div className="detail-section">
          <h3>Personal Information</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Age:</span>
              {isEditing ? (
                <input
                  type="number"
                  name="age"
                  value={editForm.age}
                  onChange={handleEditChange}
                  className="edit-input"
                />
              ) : (
                <span>{user.age}</span>
              )}
            </div>
            <div className="detail-item">
              <span className="detail-label">Gender:</span>
              {isEditing ? (
                <select
                  name="gender"
                  value={editForm.gender}
                  onChange={handleEditChange}
                  className="edit-select"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <span>{user.gender}</span>
              )}
            </div>
            <div className="detail-item">
              <span className="detail-label">Height (cm):</span>
              {isEditing ? (
                <input
                  type="number"
                  name="height"
                  value={editForm.height}
                  onChange={handleEditChange}
                  className="edit-input"
                />
              ) : (
                <span>{user.height}</span>
              )}
            </div>
            <div className="detail-item">
              <span className="detail-label">Weight (kg):</span>
              {isEditing ? (
                <input
                  type="number"
                  name="weight"
                  value={editForm.weight}
                  onChange={handleEditChange}
                  className="edit-input"
                />
              ) : (
                <span>{user.weight}</span>
              )}
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Fitness Goals</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Primary Goal:</span>
              {isEditing ? (
                <select
                  name="goal"
                  value={editForm.goal}
                  onChange={handleEditChange}
                  className="edit-select"
                >
                  <option value="Weight Loss">Weight Loss</option>
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Endurance">Endurance</option>
                </select>
              ) : (
                <span>{user.goal}</span>
              )}
            </div>
            <div className="detail-item">
              <span className="detail-label">Fitness Level:</span>
              {isEditing ? (
                <select
                  name="fitnessLevel"
                  value={editForm.fitnessLevel}
                  onChange={handleEditChange}
                  className="edit-select"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              ) : (
                <span>{user.fitnessLevel}</span>
              )}
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Preferred Sports</h3>
          {isEditing ? (
            <div className="sports-edit">
              <div className="sports-list">
                {editForm.preferredSports.map((sport, index) => (
                  <div key={index} className="sport-tag">
                    {sport}
                    <button onClick={() => handleSportRemove(sport)} className="remove-sport">
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <button onClick={handleSportAdd} className="add-sport-btn">
                + Add Sport
              </button>
            </div>
          ) : (
            <div className="sports-list">
              {user.preferredSports.map((sport, index) => (
                <span key={index} className="sport-tag">
                  {sport}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStatsTab = () => (
    <div className="stats-content">
      <div className="stats-section">
        <h3>Nutrition Progress</h3>
        <div className="calorie-progress">
          <div className="progress-info">
            <span>{user.caloriesToday} / {user.dailyCalorieGoal} kcal</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>Body Metrics</h3>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-value">{user.height} cm</div>
            <div className="metric-label">Height</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{user.weight} kg</div>
            <div className="metric-label">Weight</div>
          </div>
          <div className="metric-card">
            <div className="metric-value">{Math.round(user.weight / ((user.height/100) * (user.height/100)) * 10) / 10}</div>
            <div className="metric-label">BMI</div>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>Activity Summary</h3>
        <div className="activity-stats">
          <div className="activity-item">
            <div className="activity-value">3</div>
            <div className="activity-label">Workouts this week</div>
          </div>
          <div className="activity-item">
            <div className="activity-value">45 min</div>
            <div className="activity-label">Average duration</div>
          </div>
          <div className="activity-item">
            <div className="activity-value">85%</div>
            <div className="activity-label">Goal completion</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="profile-container">
      <div className="profile-actions">
        <button className="logout-btn" onClick={handleLogout}>
          Log Out
        </button>
        {isEditing ? (
          <div className="edit-actions">
            <button className="cancel-btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        ) : (
          <button className="edit-btn" onClick={() => {
            setEditForm({ ...user });
            setIsEditing(true);
          }}>
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button 
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          Statistics
        </button>
      </div>

      {activeTab === 'profile' ? renderProfileTab() : renderStatsTab()}
    </div>
  );
};

export default ProfilePage;