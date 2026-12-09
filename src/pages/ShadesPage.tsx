import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import shadesJson from '../data/shadesData.json';

interface OptionItem {
  value: string;
  label: string;
}

export interface ShadeItem {
  id: number;
  title: string;
  blendShade: string;
  fancyShade: string;
  colorGroup: string;
  cardImg: string;
  detailImg: string;
  descriptions: string[];
  blendIds?: string[];
  colorIds?: string[];
}

interface ShadesDataset {
  blendOptions: OptionItem[];
  colorOptions: OptionItem[];
  shades: ShadeItem[];
}

const dataset = shadesJson as ShadesDataset;

export const ShadesPage: React.FC = () => {
  const [selectedBlend, setSelectedBlend] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [keyword, setKeyword] = useState('');
  const [appliedFilter, setAppliedFilter] = useState({
    blend: '',
    color: '',
    keyword: '',
  });

  const handleApplyFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilter({
      blend: selectedBlend,
      color: selectedColor,
      keyword: keyword.trim(),
    });
  };

  const kwLower = appliedFilter.keyword.toLowerCase();

  const filteredShades = dataset.shades.filter((s) => {
    if (appliedFilter.blend && !(s.blendIds || []).includes(appliedFilter.blend)) {
      return false;
    }
    if (appliedFilter.color && !(s.colorIds || []).includes(appliedFilter.color)) {
      return false;
    }
    if (kwLower) {
      const hay = `${s.title} ${s.blendShade} ${s.fancyShade} ${s.colorGroup}`.toLowerCase();
      if (!hay.includes(kwLower)) {
        return false;
      }
    }
    return true;
  });

  return (
    <main className="main">
      <Breadcrumb
        title=""
        activeLabel="shades"
        bgImage="/assets/img/breadcrumb/13.jpg"
        variant1
        hideMenu
      />
      <div className="team-area bg py-120">
        <div className="container" style={{ marginBottom: '15px' }}>
          <div className="row">
            <div style={{ textAlign: 'center', fontSize: '30px', color: '#5e7b95' }}>
              Shades filter BY
            </div>
          </div>
          <form onSubmit={handleApplyFilter}>
            <div className="row mb-5 ms-5">
              <div className="col-md-3">
                <h2 className="filter_shade_h2">Blends</h2>
                <div className="input-group">
                  <select
                    className="form-control"
                    id="blend_name"
                    name="blend_name"
                    value={selectedBlend}
                    onChange={(e) => setSelectedBlend(e.target.value)}
                  >
                    <option value="">---None--- </option>
                    {dataset.blendOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <h2 className="filter_shade_h2">Color</h2>
                <div className="input-group">
                  <select
                    className="form-control"
                    id="color"
                    name="color"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                  >
                    <option value="">---None--- </option>
                    {dataset.colorOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <h2 className="filter_shade_h2">Search</h2>
                <div className="input-group">
                  <input
                    className="form-control"
                    id="search"
                    maxLength={50}
                    name="keyword"
                    placeholder=""
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-3">
                <div className="input-group">
                  <button
                    className="btn btn-secondary"
                    id="apply_filter"
                    style={{ top: '22px' }}
                    type="submit"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        <div className="container">
          <div className="row" id="shades_row">
            {filteredShades.length === 0 ? (
              <div className="col-12 text-center py-5">
                <p>No shades found matching your filter criteria.</p>
              </div>
            ) : (
              filteredShades.map((shade) => (
                <div key={shade.id} className="col-md-6 col-lg-4 col-xl-3">
                  <div className="team-item">
                    <img
                      alt="White Shades"
                      className="shade-img"
                      src={shade.cardImg}
                      loading="lazy"
                      style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1' }}
                    />
                    <div className="team-content">
                      <div className="team-bio">
                        <h5>
                          <Link to={`/shade_inner.php?id=${shade.id}`}>{shade.title}</Link>
                        </h5>
                        <p>{shade.blendShade}</p>
                        <p>{shade.fancyShade}</p>
                        <p>{shade.colorGroup}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
