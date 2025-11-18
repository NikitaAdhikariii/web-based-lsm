const bcrypt = require('bcryptjs');
const { User } = require('./src/models');

async function testLogin() {
  try {
    console.log('\n🔐 Testing Login for Nikita Adhikari\n');
    console.log('='.repeat(60));

    // ←←← CHANGE THIS EMAIL TO THE REAL ONE YOU WANT TO TEST
    const emailToTest = 'nikitaadhikari244@gmail.com';
    
    // ←←← CHANGE THIS TO THE ACTUAL PASSWORD SHE USES (or the one you set)
    const passwordToTest = 'her_actual_password_here';   // e.g. 'Nikita@123' or whatever she uses

    const user = await User.findOne({ 
      where: { email: emailToTest },
      attributes: ['id', 'email', 'firstName', 'lastName', 'role', 'isActive', 'password']
    });

    if (!user) {
      console.log('❌ User not found with email:', emailToTest);
      process.exit(1);
    }

    console.log('✅ User found:', {
      id: user.id,
      email: user.email,
      name: `${user.firstName} ${user.lastName}`,
      role: user.role,
      isActive: user.isActive
    });

    // Test instance method (recommended way)
    const isValidViaMethod = await user.validatePassword(passwordToTest);
    console.log(`\nvalidatePassword() method: ${isValidViaMethod ? '✅ PASS' : '❌ FAIL'}`);

    // Test direct bcrypt (for debugging)
    const directCompare = await bcrypt.compare(passwordToTest, user.password);
    console.log(`Direct bcrypt.compare(): ${directCompare ? '✅ PASS' : '❌ FAIL'}`);

    if (isValidViaMethod && directCompare) {
      console.log('\n🎉 Login would succeed!');
    } else {
      console.log('\n🚫 Login would fail with this password');
      console.log('   Stored hash starts with:', user.password.substring(0, 20) + '...');
    }

  } catch (error) {
    console.error('Error:', error);
  }
  
  process.exit(0);
}

testLogin();