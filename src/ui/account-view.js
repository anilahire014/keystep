import {
  api, currentAccount, discardUnsyncedProgress, flushProgress, hasAccountServer, importableSections, importGuestProgress
} from '../data/account.js';

function renderRecoveryCode(app, code) {
  app.innerHTML = `
    <header class="page-header"><h1>Save your recovery code</h1></header>
    <section class="panel account-panel">
      <p>This code lets you reset your password. Store it somewhere private. Keystep displays it only here.</p>
      <p><code></code></p>
      <button type="button" class="secondary">I saved my code</button>
    </section>`;
  app.querySelector('code').textContent = code;
  app.querySelector('button').onclick = () => location.reload();
}

function profileFields() {
  return `
    <label>Display name <input name="name" required maxlength="80" autocomplete="name"></label>
    <label>Date of birth <input name="dob" type="date" min="1900-01-01" max="${new Date().toISOString().slice(0, 10)}"></label>
    <label>Gender <input name="gender" maxlength="40"></label>
    <label>City or country <input name="location" maxlength="100"></label>
    <label>Learner role <select name="role">
      <option value="">Choose a role</option><option>Student</option><option>Working professional</option>
      <option>Job seeker</option><option>Other</option>
    </select></label>
    <label>Typing target in WPM <input name="goal" type="number" value="40" min="10" max="250" required></label>`;
}

function formValues(form) {
  const data = Object.fromEntries(new FormData(form));
  if ('goal' in data) data.goal = Number(data.goal);
  return data;
}

function bindSubmit(form, message, submit) {
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    message.textContent = '';
    try {
      await submit(formValues(form));
    } catch (error) {
      message.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  };
}

function showSignIn(app, mode) {
  const register = mode === 'register';
  const recover = mode === 'recover';
  const title = register ? 'Create an account' : recover ? 'Reset your password' : 'Sign in';
  app.innerHTML = `
    <header class="page-header"><h1>${title}</h1><p>Save your typing, Excel, and Python progress to your account.</p></header>
    <section class="panel account-panel"><form class="account-form">
      ${recover
        ? '<label>Recovery code <input name="code" maxlength="64" required></label>'
        : '<label>Username <input name="username" required minlength="3" maxlength="24" pattern="[A-Za-z0-9_]+" autocomplete="username"></label>'}
      <label>${recover ? 'New password' : 'Password'} <input name="password" type="password" required ${register || recover ? 'minlength="12"' : ''} maxlength="128" autocomplete="${register || recover ? 'new-password' : 'current-password'}"></label>
      ${register ? '<p class="detail">Use at least 12 characters. Date of birth, gender, location, and role are optional.</p>' + profileFields() : ''}
      <button type="submit" class="secondary">${title}</button>
    </form>
    <p class="account-message" role="status"></p>
    <div class="course-actions account-actions">
      ${mode === 'login' ? '<a class="secondary" href="#profile/register">Create account</a><a class="secondary" href="#profile/recover">Use recovery code</a>'
        : '<a class="secondary" href="#profile">Back to sign-in</a>'}
      <a class="secondary" href="#practice">Continue as guest</a>
    </div>
    </section>`;
  bindSubmit(app.querySelector('form'), app.querySelector('.account-message'), async data => {
    const result = await api(mode, 'POST', data);
    if (result.recoveryCode) renderRecoveryCode(app, result.recoveryCode);
    else location.reload();
  });
}

function showProfile(app, account) {
  app.innerHTML = `
    <header class="page-header"><h1>My Profile</h1><p id="profile-username"></p></header>
    <section class="panel account-panel">
      <h2>Personal details</h2><p class="detail">Date of birth, gender, location, and role are private and optional.</p>
      <form class="account-form">${profileFields()}<button type="submit" class="secondary">Save profile</button></form>
      <p class="account-message" role="status"></p>
      <div class="course-actions account-actions">
        <a href="#progress" class="secondary">My typing progress</a>
        <button id="retry-sync" type="button" class="secondary">Sync progress</button>
        <button id="sign-out" type="button" class="secondary">Sign out</button>
      </div>
      <div id="import-progress" hidden>
        <p>Import guest progress from this browser into empty course histories. Import only if this practice belongs to you.</p>
        <button type="button" class="secondary">Import guest progress</button>
      </div>
    </section>`;
  app.querySelector('#profile-username').textContent = '@' + account.username;
  const form = app.querySelector('form');
  for (const [key, value] of Object.entries(account.profile)) {
    const field = form.elements.namedItem(key);
    if (field) field.value = value;
  }
  const message = app.querySelector('.account-message');
  bindSubmit(form, message, async data => {
    account.profile = await api('profile', 'PUT', { ...account.profile, ...data });
    message.textContent = 'Profile saved.';
  });

  function action(button, run) {
    button.onclick = async () => {
      button.disabled = true;
      try {
        await run();
      } catch (error) {
        message.textContent = error.message;
      } finally {
        button.disabled = false;
      }
    };
  }
  action(app.querySelector('#retry-sync'), async () => {
    message.textContent = await flushProgress() ? 'Progress is synced.' : 'Progress could not be synced. Check the status in the sidebar.';
  });
  action(app.querySelector('#sign-out'), async () => {
    if (!await flushProgress() && !window.confirm('Some progress is unsynced. Sign out and discard those changes?')) return;
    await api('logout', 'POST', {});
    discardUnsyncedProgress();
    location.reload();
  });
  const migration = app.querySelector('#import-progress');
  migration.hidden = !importableSections().length;
  action(migration.querySelector('button'), async () => {
    if (await importGuestProgress()) location.reload();
    else message.textContent = 'Import could not finish. Check the sync status and retry.';
  });
}

export function showAccount(app, page) {
  if (!hasAccountServer()) {
    app.innerHTML = `
      <header class="page-header"><h1>My Profile</h1></header>
      <section class="panel account-panel">
        <p>Start Keystep with <code>python3 -m server</code> or <code>py -3 -m server</code> on Windows to enable accounts.</p>
        <a class="secondary" href="#practice">Continue as guest</a>
      </section>`;
  } else if (currentAccount()) {
    showProfile(app, currentAccount());
  } else {
    showSignIn(app, ['register', 'recover'].includes(page) ? page : 'login');
  }
}
