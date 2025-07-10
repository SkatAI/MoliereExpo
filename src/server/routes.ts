import express from 'express';
import {
  getAllPlays,
  getPlay,
  getPlayCharacters,
  getFeaturedCharacters,
  getCharacter,
  getSceneVerses,
  getCharacterVerses,
  getPlayStructure,
  getSceneInfo,
  searchVerses,
  getPlayScenes
} from './services';

const router = express.Router();

// ===== PLAY ROUTES =====

router.get('/plays', (req, res) => {
  try {
    const plays = getAllPlays();
    res.json(plays);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch plays' });
  }
});

router.get('/plays/:playKey', (req, res) => {
  try {
    const play = getPlay(req.params.playKey);
    if (!play) {
      return res.status(404).json({ error: 'Play not found' });
    }
    res.json(play);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch play' });
  }
});

// ===== SCENE ROUTES =====

router.get('/plays/:playKey/scenes', (req, res) => {
  try {
    const scenes = getPlayScenes(req.params.playKey);
    res.json(scenes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch scenes' });
  }
});

router.get('/plays/:playKey/scenes/:act/:scene', (req, res) => {
  try {
    const { playKey, act, scene } = req.params;
    const sceneInfo = getSceneInfo(playKey, parseInt(act), parseInt(scene));
    if (!sceneInfo) {
      return res.status(404).json({ error: 'Scene not found' });
    }
    res.json(sceneInfo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch scene' });
  }
});

// ===== CHARACTER ROUTES =====

router.get('/plays/:playKey/characters', (req, res) => {
  try {
    const characters = getPlayCharacters(req.params.playKey);
    res.json(characters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch characters' });
  }
});

router.get('/plays/:playKey/characters/featured', (req, res) => {
  try {
    const characters = getFeaturedCharacters(req.params.playKey);
    res.json(characters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch featured characters' });
  }
});

router.get('/characters/:slug', (req, res) => {
  try {
    const character = getCharacter(req.params.slug);
    if (!character) {
      return res.status(404).json({ error: 'Character not found' });
    }
    res.json(character);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch character' });
  }
});

// ===== VERSE ROUTES =====

router.get('/plays/:playKey/scenes/:act/:scene/verses', (req, res) => {
  try {
    const { playKey, act, scene } = req.params;
    const verses = getSceneVerses(playKey, parseInt(act), parseInt(scene));
    res.json(verses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch verses' });
  }
});

router.get('/characters/:char/verses', (req, res) => {
  try {
    const verses = getCharacterVerses(req.params.char);
    res.json(verses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch character verses' });
  }
});

// ===== NAVIGATION ROUTES =====

router.get('/plays/:playKey/structure', (req, res) => {
  try {
    const structure = getPlayStructure(req.params.playKey);
    res.json(structure);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch play structure' });
  }
});

// ===== SEARCH ROUTES =====

router.get('/search/verses', (req, res) => {
  try {
    const { q } = req.query;
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: 'Query parameter required' });
    }
    
    const verses = searchVerses(q);
    res.json(verses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search verses' });
  }
});

// ===== UTILITY ROUTES =====

router.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    database: 'connected'
  });
});

export default router;