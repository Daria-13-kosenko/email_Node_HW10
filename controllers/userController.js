import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import users from '../data/users.js'

const SECRET_KEY = 'my_secret_key'

async function register(req, res) {
  try {
    const { username, email, password, role } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({
        message: 'Username, email and password are required',
      })
    }

    const existingUser = users.find((user) => user.email === email)

    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registried',
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = {
      id: users.lenght ? users[users.length - 1].id + 1 : 1,
      username,
      email,
      password: hashedPassword,
      role: role || 'user',
    }

    users.push(newUser)

    res.status(201).json({
      message: 'User registried successfully',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    })
  } catch (error) {
    res.status(500).json({
      message: ' Server error',
    })
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required',
      })
    }

    const user = users.find((user) => user.email === email)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid password',
      })
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      SECRET_KEY,
      { expiresIn: '1h' },
    )

    res.json({
      message: 'Login successfully',
      token,
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

function updateEmail(req, res) {
  try {
    const { newEmail } = req.body

    if (!newEmail) {
      return res.status(400).json({ message: 'New email is required' })
    }

    const user = users.find((user) => user.id === req.user.id)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const emailExist = users.find((u) => u.email === newEmail)

    if (emailExist) {
      return res.status(400).json({ message: 'Email already is use' })
    }

    user.email = newEmail

    res.json({
      message: 'Email updated successfully',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

function deleteAccount(req, res) {
  try {
    const userIndex = users.findIndex((user) => user.id === req.user.id)

    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' })
    }

    users.splite(userIndex, 1)

    res.json({
      message: 'Account deleted successfully',
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

function updateRole(req, res) {
  try {
    const { userId, newRole } = req.body

    if (!userId || !newRole) {
      return res.status(400).json({
        message: 'userId and newRole are required',
      })
    }

    const user = users.find((user) => user.id === userId)

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    user.role = newRole

    res.json({
      message: 'User role updated successfully',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

function refreshToken(req, res) {
  try {
    const user = users.find((user) => user.id === req.user.id)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const newToken = jwt.sing(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      SECRET_KEY,
      { expiresIn: '1h' },
    )

    res.json({
      message: 'Token refreshed successfully',
      token: newToken,
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

function getProfile(req, res) {
  const user = users.find((user) => user.id === req.user.id)

  if (!user) {
    return res.status(404).json({ message: 'User not found' })
  }
  res.json({
    message: 'Protected route works',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  })
}

export {
  register,
  login,
  updateEmail,
  deleteAccount,
  updateRole,
  refreshToken,
  getProfile,
}
