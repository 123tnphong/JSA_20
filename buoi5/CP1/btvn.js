const STORAGE_KEY = 'buoi5-user-information';
const form = document.querySelector('#user-form');
const statusMessage = document.querySelector('#status');
const profileName = document.querySelector('#profile-name');
const profileInfo = document.querySelector('#profile-info');
const profileAvatar = document.querySelector('#profile-avatar');

function readProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    // Đọc được cả danh sách từ bài 1 để không làm mất hồ sơ cũ.
    return Array.isArray(saved) ? saved[saved.length - 1] || null : saved;
  } catch {
    return null;
  }
}

function showProfile(profile) {
  if (!profile) return;

  profileName.textContent = profile.name || 'Chưa có tên';
  profileInfo.replaceChildren();
  [
    ['Email', profile.email],
    ['Điện thoại', profile.phone],
    ['Địa chỉ', profile.address]
  ].forEach(([label, value]) => {
    if (!value) return;
    const line = document.createElement('p');
    line.textContent = `${label}: ${value}`;
    profileInfo.append(line);
  });

  if (profile.avatar) {
    profileAvatar.src = profile.avatar;
    profileAvatar.hidden = false;
    profileAvatar.onerror = () => { profileAvatar.hidden = true; };
  } else {
    profileAvatar.removeAttribute('src');
    profileAvatar.hidden = true;
  }

  for (const [field, value] of Object.entries(profile)) {
    const input = form.elements.namedItem(field);
    if (input && typeof value === 'string') input.value = value;
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(form);
  const profile = Object.fromEntries(
    ['name', 'email', 'phone', 'address', 'avatar'].map(key => [key, String(formData.get(key) || '').trim()])
  );

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    showProfile(profile);
    statusMessage.textContent = 'Đã lưu hồ sơ thành công.';
    statusMessage.classList.add('success');
  } catch {
    statusMessage.textContent = 'Không thể lưu dữ liệu. Hãy kiểm tra cài đặt trình duyệt.';
    statusMessage.classList.remove('success');
  }
});

showProfile(readProfile());
