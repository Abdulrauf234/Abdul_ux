import React, { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  ArrowUp,
  ArrowDown,
  Upload,
  Save,
  X,
} from 'lucide-react';
import { uploadPortfolioImage } from '../../lib/storageService';
import { cleanText, sanitizeExternalUrl } from '../../utils/sanitize';

/* ==========================================================================
   1. PROJECTS MANAGER TAB
   ========================================================================== */
export function ProjectsManagerTab({ projects, onSave, notify }) {
  const [editing, setEditing] = useState(null);
  const [uploading, setUploading] = useState(false);

  const sorted = [...projects].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

  const startNew = () => {
    setEditing({
      id: `proj-${Date.now()}`,
      title: '',
      category: 'Web Application',
      shortDescription: '',
      technologiesText: 'React, JavaScript, CSS',
      imageUrl: '',
      artworkTheme: 'ux-portfolio',
      liveUrl: '',
      sourceUrl: '',
      status: 'Published',
      stageNote: 'Portfolio Showcase',
      featured: true,
      order: sorted.length + 1,
      highlightsText: '',
      isNew: true,
    });
  };

  const startEdit = (p) => {
    setEditing({
      ...p,
      technologiesText: (p.technologies || []).join(', '),
      highlightsText: (p.highlights || []).join('\n'),
      isNew: false,
    });
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioImage(file, 'projects');
      setEditing((prev) => ({ ...prev, imageUrl: url }));
      notify('Thumbnail uploaded cleanly.');
    } catch (err) {
      notify(err.message, true);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editing.title.trim() || !editing.shortDescription.trim()) {
      notify('Title and short description are required.', true);
      return;
    }

    const record = {
      id: editing.id,
      title: cleanText(editing.title, 90),
      category: cleanText(editing.category, 60),
      shortDescription: cleanText(editing.shortDescription, 450),
      technologies: editing.technologiesText
        .split(',')
        .map((t) => cleanText(t, 36))
        .filter(Boolean),
      imageUrl: editing.imageUrl || '',
      artworkTheme: editing.artworkTheme || 'ux-portfolio',
      liveUrl: sanitizeExternalUrl(editing.liveUrl),
      sourceUrl: sanitizeExternalUrl(editing.sourceUrl),
      status: editing.status === 'Draft' ? 'Draft' : 'Published',
      stageNote: cleanText(editing.stageNote, 40),
      featured: Boolean(editing.featured),
      order: Number(editing.order) || 1,
      highlights: editing.highlightsText
        .split('\n')
        .map((h) => cleanText(h, 140))
        .filter(Boolean),
    };

    const next = editing.isNew
      ? [...projects, record]
      : projects.map((p) => (p.id === record.id ? record : p));

    await onSave(next, `${editing.isNew ? 'Created' : 'Updated'} project "${record.title}"`);
    setEditing(null);
  };

  const moveOrder = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reindexed = copy.map((item, i) => ({ ...item, order: i + 1 }));
    await onSave(reindexed, `Reordered project "${moved.title}"`);
  };

  const handleDelete = async (proj) => {
    const next = projects.filter((p) => p.id !== proj.id);
    await onSave(next, `Deleted project "${proj.title}"`);
  };

  return (
    <div>
      <div className="admin-panel">
        <div className="admin-panel__head">
          <div>
            <h2 className="admin-panel__title">Project Showcase ({projects.length})</h2>
            <p className="admin-item-row__meta">
              Add, edit, reorder, upload thumbnails, or toggle Published/Draft status.
            </p>
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={startNew}>
            <Plus size={15} />
            <span>Add Project</span>
          </button>
        </div>

        <div className="admin-list">
          {sorted.map((proj, idx) => (
            <div key={proj.id} className="admin-item-row">
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">
                  <span>{proj.title}</span>
                  <span className={`tag ${proj.status === 'Published' ? 'tag--accent' : ''}`}>
                    {proj.status}
                  </span>
                </div>
                <span className="admin-item-row__meta">
                  {proj.category} • {(proj.technologies || []).join(', ')}
                </span>
              </div>

              <div className="admin-item-row__actions">
                <button
                  type="button"
                  className="admin-icon-btn"
                  disabled={idx === 0}
                  onClick={() => moveOrder(idx, -1)}
                  title="Move up"
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  disabled={idx === sorted.length - 1}
                  onClick={() => moveOrder(idx, 1)}
                  title="Move down"
                >
                  <ArrowDown size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() => startEdit(proj)}
                  title="Edit project"
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() => handleDelete(proj)}
                  title="Delete project"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div className="admin-panel__head">
            <h3 className="admin-panel__title">
              {editing.isNew ? 'Create Project' : `Edit "${editing.title}"`}
            </h3>
            <button
              type="button"
              className="admin-icon-btn"
              onClick={() => setEditing(null)}
              aria-label="Cancel editing"
            >
              <X size={16} />
            </button>
          </div>

          <div className="admin-form-grid">
            <div className="form-field">
              <label>Project Title</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label>Category</label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Visibility Status</label>
              <select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft (Hidden from public)</option>
              </select>
            </div>

            <div className="form-field">
              <label>Stage Label</label>
              <input
                type="text"
                placeholder="Portfolio Showcase"
                value={editing.stageNote}
                onChange={(e) => setEditing({ ...editing, stageNote: e.target.value })}
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Short Description</label>
              <textarea
                rows={3}
                value={editing.shortDescription}
                onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                required
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Technologies (comma-separated)</label>
              <input
                type="text"
                value={editing.technologiesText}
                onChange={(e) => setEditing({ ...editing, technologiesText: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Live Project URL (optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={editing.liveUrl}
                onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Source Code URL (optional)</label>
              <input
                type="url"
                placeholder="https://github.com/..."
                value={editing.sourceUrl}
                onChange={(e) => setEditing({ ...editing, sourceUrl: e.target.value })}
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Project Thumbnail Upload (JPG, PNG, WebP, SVG • max 2 MB)</label>
              <div className="admin-upload-row">
                <label className="btn btn--outline btn--sm">
                  <Upload size={14} />
                  <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                    onChange={handleUpload}
                    hidden
                  />
                </label>
                {editing.imageUrl && (
                  <>
                    <img
                      src={editing.imageUrl}
                      alt="Thumbnail preview"
                      className="admin-thumb-preview"
                    />
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setEditing({ ...editing, imageUrl: '' })}
                    >
                      Remove Image
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="form-field admin-form-full">
              <label>Highlights (one per line)</label>
              <textarea
                rows={3}
                value={editing.highlightsText}
                onChange={(e) => setEditing({ ...editing, highlightsText: e.target.value })}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.15rem', display: 'flex', gap: '0.65rem' }}>
            <button type="submit" className="btn btn--primary btn--sm">
              <Save size={14} />
              <span>Save Project</span>
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ==========================================================================
   2. INSIGHTS & DISCOVERIES TAB
   ========================================================================== */
export function InsightsManagerTab({ insights, onSave, notify }) {
  const [editing, setEditing] = useState(null);
  const [uploading, setUploading] = useState(false);

  const startNew = () => {
    setEditing({
      id: `ins-${Date.now()}`,
      title: '',
      category: 'Design Inspiration',
      source: 'Daily Discovery',
      date: new Date().toISOString().slice(0, 10),
      excerpt: '',
      externalUrl: '',
      imageUrl: '',
      accentTone: 'crimson',
      isNew: true,
    });
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioImage(file, 'insights');
      setEditing((prev) => ({ ...prev, imageUrl: url }));
      notify('Discovery cover image uploaded.');
    } catch (err) {
      notify(err.message, true);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editing.title.trim() || !editing.excerpt.trim()) {
      notify('Title and excerpt are required.', true);
      return;
    }

    const record = {
      id: editing.id,
      title: cleanText(editing.title, 120),
      category: cleanText(editing.category, 50),
      source: cleanText(editing.source, 50),
      date: editing.date || new Date().toISOString().slice(0, 10),
      excerpt: cleanText(editing.excerpt, 600),
      externalUrl: sanitizeExternalUrl(editing.externalUrl),
      imageUrl: editing.imageUrl || '',
      accentTone: editing.accentTone || 'neutral',
    };

    const next = editing.isNew
      ? [record, ...insights]
      : insights.map((i) => (i.id === record.id ? record : i));

    await onSave(next, `${editing.isNew ? 'Published' : 'Updated'} discovery "${record.title}"`);
    setEditing(null);
  };

  return (
    <div>
      <div className="admin-panel">
        <div className="admin-panel__head">
          <div>
            <h2 className="admin-panel__title">Inspiration &amp; Insights ({insights.length})</h2>
            <p className="admin-item-row__meta">
              Publish daily discoveries, Pinterest boards, Dribbble picks, and tech notes.
            </p>
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={startNew}>
            <Plus size={15} />
            <span>Publish Discovery</span>
          </button>
        </div>

        <div className="admin-list">
          {insights.map((item) => (
            <div key={item.id} className="admin-item-row">
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">
                  <span>{item.title}</span>
                  <span className="tag">{item.category}</span>
                </div>
                <span className="admin-item-row__meta">
                  {item.source} • {item.date}
                </span>
              </div>
              <div className="admin-item-row__actions">
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() => setEditing({ ...item, isNew: false })}
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() =>
                    onSave(
                      insights.filter((i) => i.id !== item.id),
                      `Removed discovery "${item.title}"`
                    )
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div className="admin-panel__head">
            <h3 className="admin-panel__title">
              {editing.isNew ? 'Publish New Discovery' : 'Edit Discovery'}
            </h3>
            <button type="button" className="admin-icon-btn" onClick={() => setEditing(null)}>
              <X size={16} />
            </button>
          </div>

          <div className="admin-form-grid">
            <div className="form-field admin-form-full">
              <label>Title</label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label>Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              >
                <option value="Design Inspiration">Design Inspiration</option>
                <option value="Dribbble Discovery">Dribbble Discovery</option>
                <option value="Pinterest Board">Pinterest Board</option>
                <option value="Interesting Tech">Interesting Tech</option>
                <option value="Dev Resource">Dev Resource</option>
                <option value="Personal Observation">Personal Observation</option>
              </select>
            </div>

            <div className="form-field">
              <label>Source Label</label>
              <input
                type="text"
                value={editing.source}
                onChange={(e) => setEditing({ ...editing, source: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Date</label>
              <input
                type="date"
                value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>External Link (optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={editing.externalUrl}
                onChange={(e) => setEditing({ ...editing, externalUrl: e.target.value })}
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Excerpt / Observation Note</label>
              <textarea
                rows={3}
                value={editing.excerpt}
                onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                required
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Cover Image (optional)</label>
              <div className="admin-upload-row">
                <label className="btn btn--outline btn--sm">
                  <Upload size={14} />
                  <span>{uploading ? 'Uploading...' : 'Upload Cover'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/svg+xml"
                    onChange={handleUpload}
                    hidden
                  />
                </label>
                {editing.imageUrl && (
                  <img src={editing.imageUrl} alt="Preview" className="admin-thumb-preview" />
                )}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.15rem', display: 'flex', gap: '0.65rem' }}>
            <button type="submit" className="btn btn--primary btn--sm">
              <Save size={14} />
              <span>Save Discovery</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ==========================================================================
   3. ONGOING PROJECTS TAB
   ========================================================================== */
export function OngoingManagerTab({ ongoingProjects, onSave, notify }) {
  const [editing, setEditing] = useState(null);

  const startNew = () => {
    setEditing({
      id: `ong-${Date.now()}`,
      name: '',
      description: '',
      status: 'In Development',
      stackText: 'React, CSS',
      lastUpdated: new Date().toISOString().slice(0, 10),
      showProgress: true,
      progress: 40,
      previewLabel: 'ACTIVE LAB',
      isNew: true,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editing.name.trim()) {
      notify('Project name is required.', true);
      return;
    }

    const record = {
      id: editing.id,
      name: cleanText(editing.name, 90),
      description: cleanText(editing.description, 420),
      status: editing.status,
      stack: editing.stackText
        .split(',')
        .map((s) => cleanText(s, 36))
        .filter(Boolean),
      lastUpdated: editing.lastUpdated,
      showProgress: Boolean(editing.showProgress),
      progress: Math.min(100, Math.max(0, Number(editing.progress) || 0)),
      previewLabel: cleanText(editing.previewLabel, 24),
    };

    const next = editing.isNew
      ? [record, ...ongoingProjects]
      : ongoingProjects.map((o) => (o.id === record.id ? record : o));

    await onSave(next, `${editing.isNew ? 'Added' : 'Updated'} ongoing build "${record.name}"`);
    setEditing(null);
  };

  return (
    <div>
      <div className="admin-panel">
        <div className="admin-panel__head">
          <div>
            <h2 className="admin-panel__title">Ongoing Projects ({ongoingProjects.length})</h2>
            <p className="admin-item-row__meta">
              Track Planning, In Development, Testing, and Completed builds.
            </p>
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={startNew}>
            <Plus size={15} />
            <span>Add Ongoing Build</span>
          </button>
        </div>

        <div className="admin-list">
          {ongoingProjects.map((proj) => (
            <div key={proj.id} className="admin-item-row">
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">
                  <span>{proj.name}</span>
                  <span className="tag tag--accent">{proj.status}</span>
                </div>
                <span className="admin-item-row__meta">
                  Updated {proj.lastUpdated} • {proj.progress ?? 0}%
                </span>
              </div>
              <div className="admin-item-row__actions">
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() =>
                    setEditing({
                      ...proj,
                      stackText: (proj.stack || []).join(', '),
                      isNew: false,
                    })
                  }
                >
                  <Edit3 size={15} />
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() =>
                    onSave(
                      ongoingProjects.filter((o) => o.id !== proj.id),
                      `Removed ongoing build "${proj.name}"`
                    )
                  }
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <form className="admin-panel" onSubmit={handleSubmit}>
          <div className="admin-panel__head">
            <h3 className="admin-panel__title">
              {editing.isNew ? 'New Ongoing Build' : 'Edit Ongoing Build'}
            </h3>
            <button type="button" className="admin-icon-btn" onClick={() => setEditing(null)}>
              <X size={16} />
            </button>
          </div>

          <div className="admin-form-grid">
            <div className="form-field">
              <label>Project Name</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label>Development Status</label>
              <select
                value={editing.status}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              >
                <option value="Planning">Planning</option>
                <option value="In Development">In Development</option>
                <option value="Testing">Testing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="form-field">
              <label>Last Updated</label>
              <input
                type="date"
                value={editing.lastUpdated}
                onChange={(e) => setEditing({ ...editing, lastUpdated: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Progress ({editing.progress}%)</label>
              <input
                type="range"
                min="0"
                max="100"
                value={editing.progress}
                onChange={(e) => setEditing({ ...editing, progress: Number(e.target.value) })}
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Technology Stack (comma-separated)</label>
              <input
                type="text"
                value={editing.stackText}
                onChange={(e) => setEditing({ ...editing, stackText: e.target.value })}
              />
            </div>

            <div className="form-field admin-form-full">
              <label>Description</label>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.15rem' }}>
            <button type="submit" className="btn btn--primary btn--sm">
              <Save size={14} />
              <span>Save Build</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ==========================================================================
   4. WORK AREAS, KNOW-HOW & WORKSTATIONS TAB
   ========================================================================== */
export function SkillsAndWorkTab({
  workAreas,
  knowHow,
  workstations,
  onSaveWork,
  onSaveKnowHow,
  onSaveWorkstations,
  notify,
}) {
  const [newSkill, setNewSkill] = useState({ category: knowHow[0]?.category || 'Development', name: '', iconKey: 'react' });
  const [newTool, setNewTool] = useState({ name: '', role: '', description: '', iconKey: 'vscode' });
  const [workDraft, setWorkDraft] = useState(workAreas);

  useEffect(() => {
    setWorkDraft(workAreas);
  }, [workAreas]);

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) return;
    const next = knowHow.map((group) => {
      if (group.category !== newSkill.category) return group;
      return {
        ...group,
        items: [
          ...group.items,
          { id: `kh-${Date.now()}`, name: cleanText(newSkill.name, 40), iconKey: newSkill.iconKey },
        ],
      };
    });
    await onSaveKnowHow(next, `Added skill "${newSkill.name}" to ${newSkill.category}`);
    setNewSkill({ ...newSkill, name: '' });
  };

  const handleRemoveSkill = async (cat, skillId, name) => {
    const next = knowHow.map((group) =>
      group.category === cat
        ? { ...group, items: group.items.filter((i) => i.id !== skillId) }
        : group
    );
    await onSaveKnowHow(next, `Removed skill "${name}"`);
  };

  const handleAddTool = async (e) => {
    e.preventDefault();
    if (!newTool.name.trim()) return;
    const next = [
      ...workstations,
      {
        id: `ws-${Date.now()}`,
        name: cleanText(newTool.name, 40),
        role: cleanText(newTool.role || 'Workflow Tool', 50),
        description: cleanText(newTool.description, 160),
        iconKey: newTool.iconKey,
      },
    ];
    await onSaveWorkstations(next, `Added workstation tool "${newTool.name}"`);
    setNewTool({ name: '', role: '', description: '', iconKey: 'vscode' });
  };

  return (
    <div>
      {/* Know-How Skills */}
      <div className="admin-panel">
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">Know-How Skills &amp; Technologies</h2>
        </div>

        <form onSubmit={handleAddSkill} className="admin-form-grid" style={{ marginBottom: '1.25rem' }}>
          <div className="form-field">
            <label>Category</label>
            <select
              value={newSkill.category}
              onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
            >
              {knowHow.map((g) => (
                <option key={g.category} value={g.category}>
                  {g.category}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Skill Name</label>
            <input
              type="text"
              placeholder="e.g., TypeScript, Next.js..."
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Icon Style</label>
            <select
              value={newSkill.iconKey}
              onChange={(e) => setNewSkill({ ...newSkill, iconKey: e.target.value })}
            >
              <option value="react">React / Framework</option>
              <option value="javascript">JavaScript</option>
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="expo">Expo / Mobile</option>
              <option value="vscode">VS Code</option>
              <option value="chatgpt">ChatGPT / AI</option>
              <option value="grok">Grok</option>
              <option value="coreldraw">CorelDRAW</option>
              <option value="canva">Canva</option>
              <option value="capcut">CapCut</option>
            </select>
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn--primary btn--sm">
              <Plus size={14} />
              <span>Add Skill</span>
            </button>
          </div>
        </form>

        <div className="admin-list">
          {knowHow.map((group) => (
            <div key={group.category} className="admin-item-row">
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">{group.category}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
                  {group.items.map((item) => (
                    <span key={item.id} className="tag">
                      {item.name}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(group.category, item.id, item.name)}
                        aria-label={`Remove ${item.name}`}
                        style={{ marginLeft: '4px', color: 'var(--accent)' }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workstations */}
      <div className="admin-panel">
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">Workstations &amp; Applications ({workstations.length})</h2>
        </div>

        <form onSubmit={handleAddTool} className="admin-form-grid" style={{ marginBottom: '1rem' }}>
          <div className="form-field">
            <label>Application Name</label>
            <input
              type="text"
              placeholder="e.g., Figma"
              value={newTool.name}
              onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Workflow Role</label>
            <input
              type="text"
              placeholder="e.g., Interface Prototyping"
              value={newTool.role}
              onChange={(e) => setNewTool({ ...newTool, role: e.target.value })}
            />
          </div>
          <div className="form-field admin-form-full">
            <label>Workflow Contribution</label>
            <input
              type="text"
              placeholder="Short description of how it helps your process"
              value={newTool.description}
              onChange={(e) => setNewTool({ ...newTool, description: e.target.value })}
            />
          </div>
          <div className="admin-form-full">
            <button type="submit" className="btn btn--primary btn--sm">
              <Plus size={14} />
              <span>Add Application</span>
            </button>
          </div>
        </form>

        <div className="admin-list">
          {workstations.map((w) => (
            <div key={w.id} className="admin-item-row">
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">{w.name}</div>
                <span className="admin-item-row__meta">
                  {w.role} — {w.description}
                </span>
              </div>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() =>
                  onSaveWorkstations(
                    workstations.filter((t) => t.id !== w.id),
                    `Removed workstation tool "${w.name}"`
                  )
                }
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Work Areas */}
      <div className="admin-panel">
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">What I Do — Disciplines ({workDraft.length})</h2>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={async () => {
              await onSaveWork(workDraft, 'Updated Work disciplines');
              notify('Work disciplines saved.');
            }}
          >
            <Save size={14} />
            <span>Save All Disciplines</span>
          </button>
        </div>

        <div className="admin-list">
          {workDraft.map((area, idx) => (
            <div key={area.id} className="admin-item-row">
              <div className="admin-form-grid" style={{ width: '100%' }}>
                <div className="form-field">
                  <label>Title</label>
                  <input
                    type="text"
                    value={area.title}
                    onChange={(e) => {
                      const next = [...workDraft];
                      next[idx] = { ...area, title: e.target.value };
                      setWorkDraft(next);
                    }}
                  />
                </div>
                <div className="form-field">
                  <label>Tag</label>
                  <input
                    type="text"
                    value={area.tag || ''}
                    onChange={(e) => {
                      const next = [...workDraft];
                      next[idx] = { ...area, tag: e.target.value };
                      setWorkDraft(next);
                    }}
                  />
                </div>
                <div className="form-field admin-form-full">
                  <label>Description</label>
                  <input
                    type="text"
                    value={area.description}
                    onChange={(e) => {
                      const next = [...workDraft];
                      next[idx] = { ...area, description: e.target.value };
                      setWorkDraft(next);
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
