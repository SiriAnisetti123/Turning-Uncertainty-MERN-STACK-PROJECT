exports.auth = async (req, res) => {
  const { name, mobile, password } = req.body;

  let student = await Student.findOne({ mobile });

  if (student) {
    const ok = await bcrypt.compare(password, student.password);
    if (!ok) return res.json({ message: "Wrong password" });

    return res.json({ message: "Login successful", student });
  }

  const hash = await bcrypt.hash(password, 10);
  student = new Student({ name, mobile, password: hash });
  await student.save();

  res.json({ message: "Signup successful", student });
};