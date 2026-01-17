import mongoose from 'mongoose';

const heroSchema = new mongoose.Schema({
  title: String,
  subtitle: String,
  buttonText: String,
  image: String,
}, { timestamps: true });

const Hero = mongoose.models.Hero || mongoose.model("Hero", heroSchema);

export default Hero;
