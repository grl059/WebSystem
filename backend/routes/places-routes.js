const express = require('express');
const mongoose = require('mongoose');

const Place = require('../models/place');
const User = require('../models/user');

const router = express.Router();

router.get('/:pid', async (req, res, next) => {
  const placeId = req.params.pid;

  let place;
  try {
    place = await Place.findById(placeId);
  } catch (err) {
    return res.status(500).json({ message: 'Something went wrong.' });
  }

  if (!place) {
    return res.status(404).json({ message: 'Could not find place.' });
  }

  res.json({ place: place.toObject({ getters: true }) });
});

router.get('/user/:uid', async (req, res, next) => {
  const userId = req.params.uid;

  let places;
  try {
    places = await Place.find({ creator: userId });
  } catch (err) {
    return res.status(500).json({ message: 'Fetching places failed.' });
  }

  if (!places || places.length === 0) {
    return res.json({ places: [] });
  }

  res.json({ places: places.map(place => place.toObject({ getters: true })) });
});

router.post('/', async (req, res, next) => {
  const { title, description, address, location, image, creator } = req.body;

  const createdPlace = new Place({
    title,
    description,
    address,
    location,
    image,
    creator
  });

  try {
    const user = await User.findById(creator);
    if (!user) {
      return res.status(404).json({ message: 'Could not find user for provided id' });
    }
    await createdPlace.save();
    user.places.push(createdPlace);
    await user.save();
  } catch (err) {
    return res.status(500).json({ message: 'Creating place failed.', error: err });
  }

  res.status(201).json({ place: createdPlace });
});

router.patch('/:pid', async (req, res, next) => {
  const { title, description } = req.body;
  const placeId = req.params.pid;

  let place;
  try {
    place = await Place.findById(placeId);
  } catch (err) {
    return res.status(500).json({ message: 'Something went wrong, could not update place.' });
  }

  place.title = title;
  place.description = description;

  try {
    await place.save();
  } catch (err) {
    return res.status(500).json({ message: 'Something went wrong, could not save updated place.' });
  }

  res.status(200).json({ place: place.toObject({ getters: true }) });
});

router.delete('/:pid', async (req, res, next) => {
  const placeId = req.params.pid;

  let place;
  try {
    place = await Place.findById(placeId).populate('creator');
  } catch (err) {
    return res.status(500).json({ message: 'Something went wrong, could not delete place.' });
  }

  if (!place) {
    return res.status(404).json({ message: 'Could not find place for this id.' });
  }

  try {
    await place.deleteOne();
    if (place.creator) {
      place.creator.places.pull(place);
      await place.creator.save();
    }
  } catch (err) {
    return res.status(500).json({ message: 'Something went wrong, could not delete place.' });
  }

  res.status(200).json({ message: 'Deleted place.' });
});

module.exports = router;