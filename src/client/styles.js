export const CSS = `
[data-taichi-official-doc]{
  --tod-pad-x:clamp(24px,3vw,32px);
  --tod-pad-y:20px;
  --tod-pad-bottom:40px;
  --tod-section-gap:20px;
  --tod-card-gap:12px;
  --tod-field-gap:6px;
  --tod-action-gap:8px;
  box-sizing:border-box;display:flex;flex-direction:column;gap:0;width:100%;height:100%;min-height:0;padding:0;overflow:hidden;
  color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-base);font-size:13px;line-height:20px
}
[data-taichi-official-doc] *,[data-taichi-official-doc] *::before,[data-taichi-official-doc] *::after{box-sizing:border-box}
[data-taichi-official-doc] .tod-page{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0;gap:0}
[data-taichi-official-doc] .tod-page-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;flex:none;padding:var(--tod-pad-y) var(--tod-pad-x) 0}
[data-taichi-official-doc] .tod-page-titles{display:flex;flex-direction:column;gap:8px;min-width:0;flex:1}
[data-taichi-official-doc] .tod-page-actions,[data-taichi-official-doc] .tod-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-page-actions>*{display:inline-flex;align-items:center;flex:none;height:32px}
[data-taichi-official-doc] .tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}
[data-taichi-official-doc] .tod-icon-btn>button,[data-taichi-official-doc] .tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}
[data-taichi-official-doc] .tod-zoom-group,[data-tod-a4-zoom-wrap] .tod-zoom-group,.tod-zoom-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px}
[data-taichi-official-doc] .tod-zoom-fit,[data-tod-a4-zoom],.tod-zoom-fit{display:inline-flex;align-items:center;justify-content:center;min-width:3.5em;height:32px;padding:0 8px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:20px}
.tod-icon-btn{display:inline-flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px}
.tod-icon-btn>button,.tod-icon-btn button{box-sizing:border-box;width:32px;height:32px;min-width:32px;min-height:32px;padding:0!important;justify-content:center}
[data-taichi-official-doc] .tod-page-head h1,[data-taichi-official-doc] h1{margin:0;font-size:16px;line-height:24px;font-weight:500}
[data-taichi-official-doc] p{margin:0;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);flex:none;padding:16px var(--tod-pad-x) 0}
[data-taichi-official-doc] .tod-filters{display:flex;flex-wrap:wrap;align-items:center;gap:var(--tod-action-gap);min-width:0}
[data-taichi-official-doc] .tod-page-body{display:flex;flex-direction:column;gap:var(--tod-section-gap);flex:1;min-height:0;overflow:auto;padding:16px var(--tod-pad-x) var(--tod-pad-bottom)}
[data-taichi-official-doc] .tod-page-fill .tod-page-body{overflow:hidden}
[data-taichi-official-doc] .tod-section{display:flex;flex-direction:column;gap:var(--tod-card-gap);min-width:0}
[data-taichi-official-doc] .tod-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
[data-taichi-official-doc] h2{margin:0;font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--tod-card-gap);align-items:stretch}
[data-taichi-official-doc] .tod-stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--tod-card-gap);align-items:stretch}
[data-taichi-official-doc] .tod-card{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:14px 16px;background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-stat{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0;min-height:84px;padding:14px 16px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-stat span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-taichi-official-doc] .tod-stat strong,[data-taichi-official-doc] .tod-card strong{display:block;font-size:22px;line-height:28px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-actions-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:var(--tod-card-gap)}
[data-taichi-official-doc] button.tod-action-card{appearance:none;display:flex;align-items:flex-start;gap:12px;width:100%;height:auto;min-height:96px;padding:16px 18px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;line-height:20px;text-align:start;white-space:normal;cursor:pointer}
[data-taichi-official-doc] button.tod-action-card:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] button.tod-action-card:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] button.tod-action-card[data-primary=true]{border-color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-action-card svg{flex:none;width:16px;height:16px;margin-top:3px}
[data-taichi-official-doc] .tod-action-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
[data-taichi-official-doc] .tod-action-copy strong{font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-action-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-doc-list{display:flex;flex-direction:column;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1);overflow:hidden}
[data-taichi-official-doc] .tod-doc-row{appearance:none;display:flex;flex-wrap:wrap;align-items:center;gap:12px;width:100%;padding:12px 16px;border:0;border-bottom:1px solid var(--dsw-alias-border-l2);background:transparent;color:inherit;font:inherit;text-align:start;cursor:pointer}
[data-taichi-official-doc] .tod-doc-row:last-child{border-bottom:0}
[data-taichi-official-doc] .tod-doc-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] .tod-doc-row:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
[data-taichi-official-doc] .tod-doc-name{min-width:0;flex:1 1 8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-doc-meta{flex:none;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;white-space:nowrap}
[data-taichi-official-doc] .tod-badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2);font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-source-official{background:color-mix(in srgb,var(--dsw-alias-state-info-primary) 14%,transparent);color:var(--dsw-alias-state-info-primary);border-color:transparent}
[data-taichi-official-doc] .tod-source-user{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary) 14%,transparent);color:var(--dsw-alias-state-warning-primary);border-color:transparent}
[data-taichi-official-doc] .tod-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;max-width:520px;margin:0 auto;padding:48px 24px;text-align:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-empty-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}
[data-taichi-official-doc] .tod-loading{display:flex;align-items:center;justify-content:center;min-height:160px;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-field{display:flex;flex-direction:column;gap:var(--tod-field-gap);min-width:0;width:100%}
[data-taichi-official-doc] .tod-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}
[data-taichi-official-doc] .tod-drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:168px;padding:32px 24px;border:1px dashed var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);text-align:center;background:var(--dsw-alias-bg-layer-1);cursor:pointer}
[data-taichi-official-doc] .tod-drop:hover,[data-taichi-official-doc] .tod-drop[data-active=true]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-interactive-bg-hover)}
[data-taichi-official-doc] .tod-drop:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-drop svg{width:28px;height:28px;color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-drop-title{margin:0;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-drop-hint{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-drop-meta{margin:4px 0 0;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-file-input{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
[data-taichi-official-doc] .tod-file-row{display:flex;align-items:center;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-file-row svg{flex:none;width:20px;height:20px;color:var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-file-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
[data-taichi-official-doc] .tod-file-copy strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-file-copy span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-combobox,[data-taichi-official-doc] .tod-combobox-menu{display:block;width:100%;min-width:0}
[data-taichi-official-doc] button.tod-type-trigger{width:100%;justify-content:space-between;min-width:0}
[data-taichi-official-doc] .tod-type-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}
[data-taichi-official-doc] .tod-type-empty{display:block;padding:8px 10px;color:var(--dsw-alias-label-tertiary);font-size:12px;text-align:center}
[data-taichi-official-doc] .tod-hint-error{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-done-card{display:flex;flex-direction:column;gap:16px;max-width:560px}
[data-taichi-official-doc] .tod-done-head{display:flex;align-items:flex-start;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-done-mark{flex:none;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-label-on-color)}
[data-taichi-official-doc] .tod-done-copy{display:flex;flex-direction:column;gap:2px;min-width:0}
[data-taichi-official-doc] .tod-done-copy strong{font-size:15px;line-height:22px;font-weight:600;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-done-copy span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-done-actions{display:flex;flex-wrap:wrap;gap:8px}
[data-taichi-official-doc] .tod-tpl-card{display:flex;flex-direction:column;gap:12px;min-height:100%}
[data-taichi-official-doc] .tod-tpl-card-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
[data-taichi-official-doc] .tod-tpl-mark{flex:none;display:inline-flex;align-items:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-tpl-card h2{font-size:15px;line-height:22px}
[data-taichi-official-doc] .tod-tpl-card p{flex:1;font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-tpl-actions{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;margin-top:auto;min-height:32px}
[data-taichi-official-doc] .tod-tpl-primary,[data-taichi-official-doc] .tod-tpl-primary>button,[data-taichi-official-doc] button.tod-tpl-primary{flex:1 1 auto;min-width:0;height:32px;min-height:32px;max-height:32px;padding-top:0;padding-bottom:0}
[data-taichi-official-doc] .tod-tpl-icon-group{display:inline-flex;align-items:center;gap:4px;flex:none;height:32px;margin-left:0}
[data-taichi-official-doc] .tod-rule-meta{display:flex;flex-wrap:wrap;gap:16px 24px}
[data-taichi-official-doc] .tod-rule-meta span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-rule-meta strong{font-size:13px;line-height:20px;font-weight:600}
[data-taichi-official-doc] .tod-format-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:var(--tod-card-gap)}
[data-taichi-official-doc] .tod-format-chip{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-format-chip strong{font-size:13px;line-height:20px;font-weight:600}
[data-taichi-official-doc] .tod-yaml,.tod-analysis{margin:0;padding:12px 14px;max-height:320px;overflow:auto;border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;white-space:pre-wrap;word-break:break-word}
[data-taichi-official-doc] .tod-rule-row{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
[data-taichi-official-doc] .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
[data-taichi-official-doc] textarea{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);padding:8px 10px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;resize:vertical}
[data-taichi-official-doc] textarea:focus-visible,[data-taichi-official-doc] select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-yaml-edit{width:100%;min-height:360px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:18px}
[data-taichi-official-doc] select{min-height:32px;padding:4px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}
[data-taichi-official-doc] .tod-about{display:flex;flex-direction:column;gap:12px;max-width:640px}
[data-taichi-official-doc] .tod-about p{line-height:22px}
[data-taichi-official-doc] .tod-split{display:grid;grid-template-columns:minmax(0,0.92fr) minmax(0,1.08fr);gap:20px;min-height:0;flex:1;align-items:stretch}
[data-taichi-official-doc] .tod-md,.tod-arrange{flex:1;min-height:0}
[data-taichi-official-doc] .tod-page-fill .tod-split{grid-template-rows:minmax(0,1fr);min-height:0}
[data-taichi-official-doc] .tod-md-pane,[data-taichi-official-doc] .tod-md-preview{display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0;height:100%;overflow:hidden;align-self:stretch}
[data-taichi-official-doc] .tod-md-editor>.tod-field{display:flex;min-height:0;overflow:hidden}
[data-taichi-official-doc] .tod-md-editor .tod-md-editor-body{flex:1;min-height:0}
[data-taichi-official-doc] .tod-md-editor{display:grid;grid-template-rows:auto minmax(160px,1fr) auto;gap:12px;flex:1;min-height:0;height:100%;overflow:hidden}
[data-taichi-official-doc] .tod-md-editor-body{display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden}
[data-taichi-official-doc] .tod-md-toolbar{display:flex;flex-direction:column;gap:10px;flex:none;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-md-actions-primary,[data-taichi-official-doc] .tod-md-actions-preview{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0}
[data-taichi-official-doc] .tod-md-help{margin:0;padding:0 2px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-md-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1 1 auto;min-height:100%;height:100%;padding:48px 24px;text-align:center}
[data-taichi-official-doc] .tod-md-empty strong{color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px;font-weight:600}
[data-taichi-official-doc] .tod-md-empty span{max-width:18em;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-md-pane textarea{display:block;width:100%;min-height:0;height:100%;padding:12px 14px;resize:none;overflow:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:22px}
[data-taichi-official-doc] .tod-md-pane textarea:focus-visible{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-list{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}
[data-taichi-official-doc] .tod-arrange-segment{display:flex;flex-direction:column;gap:12px;min-width:0}
[data-taichi-official-doc] .tod-arrange-item{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-arrange-item[data-locked]{background:var(--dsw-alias-bg-layer-1)}
[data-taichi-official-doc] .tod-arrange-item-head{display:flex;align-items:center;justify-content:flex-start;gap:8px}
[data-taichi-official-doc] .tod-arrange-item-index,[data-taichi-official-doc] .tod-arrange-item-label{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
[data-taichi-official-doc] .tod-arrange-item-index{margin-left:auto;flex:none}
[data-taichi-official-doc] .tod-arrange-item-label{min-width:0}
[data-taichi-official-doc] .tod-arrange-move{display:flex;align-items:center;gap:2px;flex:none}
[data-taichi-official-doc] .tod-arrange-grip{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:grab}
[data-taichi-official-doc] .tod-arrange-grip:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-arrange-grip:active,[data-taichi-official-doc] .tod-arrange-item[data-dragging] .tod-arrange-grip{cursor:grabbing}
[data-taichi-official-doc] .tod-arrange-grip:focus-visible{outline:none;box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-item[data-dragging]{opacity:.6}
[data-taichi-official-doc] .tod-arrange-item[data-drop]{border-color:var(--dsw-alias-brand-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-brand-primary)}
[data-taichi-official-doc] .tod-arrange-item-tools{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-width:0}
[data-taichi-official-doc] .tod-dropdown{display:inline-flex;min-width:0;max-width:100%}
[data-taichi-official-doc] button.tod-dropdown-trigger{width:100%;min-width:0;height:28px;justify-content:space-between;gap:6px}
[data-taichi-official-doc] .tod-dropdown-value{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:start}
[data-taichi-official-doc] .tod-dropdown-role{flex:1 1 7.5em;min-width:7.5em;max-width:12em}
[data-taichi-official-doc] .tod-ai-model{flex:0 1 12em;min-width:10em;max-width:14em}
[data-taichi-official-doc] .tod-ai-model-full,[data-taichi-official-doc] .tod-ai-model.tod-ai-model-full{flex:1;min-width:0;max-width:none;width:100%}
[data-taichi-official-doc] .tod-ai-status-card,[data-taichi-official-doc] .tod-ai-panel-card{display:flex;flex-direction:column;gap:10px}
[data-taichi-official-doc] .tod-review-ai .tod-card>strong,[data-taichi-official-doc] .tod-ai-item strong{display:block;font-size:13px;line-height:20px;font-weight:600;font-variant-numeric:normal}
[data-taichi-official-doc] .tod-ai-model-field{display:flex;flex-direction:column;gap:6px;min-width:0}
[data-taichi-official-doc] .tod-ai-model-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;font-weight:500}
[data-taichi-official-doc] .tod-ai-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-ai-loading strong{font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-md-drafting{flex:1;min-height:160px}
[data-taichi-official-doc] .tod-ai-summary{margin:0;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
[data-taichi-official-doc] .tod-ai-analyze-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-arrange-item-tools .tod-icon-btn button[aria-pressed=true]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-icon-btn-danger button:hover{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-arrange-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;flex:none}
[data-taichi-official-doc] .tod-arrange-history{display:inline-flex;align-items:center;gap:4px;margin-left:auto}
[data-taichi-official-doc] .tod-arrange-item textarea{display:block;width:100%;min-height:72px;padding:8px 10px;line-height:20px}
[data-taichi-official-doc] .tod-arrange-item[data-role="title"] textarea,[data-taichi-official-doc] .tod-arrange-item[data-role="header_org"] textarea{min-height:44px;text-align:center}
[data-taichi-official-doc] .tod-cfg{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:auto;padding-right:2px}
[data-taichi-official-doc] .tod-cfg-reset,[data-taichi-official-doc] .tod-cfg-reset button{flex:none;align-self:stretch;box-sizing:border-box;min-height:36px;height:auto;padding:8px 14px;line-height:20px}
[data-taichi-official-doc] .tod-cfg-section{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-cfg-section h3{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);font-weight:600}
[data-taichi-official-doc] .tod-cfg-field{display:flex;align-items:center;gap:8px;min-width:0}
[data-taichi-official-doc] .tod-cfg-field>span{flex:none;width:4.5em;color:var(--dsw-alias-label-secondary);font-size:12px}
[data-taichi-official-doc] .tod-cfg-field>.tod-dropdown{flex:1;min-width:0;max-width:none}
[data-taichi-official-doc] .tod-cfg-field input,[data-taichi-official-doc] .tod-cfg-field select{flex:1;min-width:0;height:28px;padding:0 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px}
[data-taichi-official-doc] .tod-cfg-field em{flex:none;color:var(--dsw-alias-label-tertiary);font-style:normal;font-size:11px}
[data-taichi-official-doc] .tod-cfg-field-wide{align-items:flex-start}
[data-taichi-official-doc] .tod-cfg-field-wide>span{padding-top:6px}
[data-taichi-official-doc] .tod-cfg-check{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-primary)}
[data-taichi-official-doc] .tod-cfg-stamp{display:flex;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-cfg-stamp img{width:48px;height:48px;object-fit:contain;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base)}
[data-taichi-official-doc] .tod-review{display:flex;flex-direction:column;gap:16px;min-height:0;flex:1}
[data-taichi-official-doc] .tod-review-split{display:grid;grid-template-columns:minmax(260px,360px) minmax(0,1fr);gap:20px;min-height:0;flex:1}
[data-taichi-official-doc] .tod-review-list,[data-taichi-official-doc] .tod-review-ai{min-height:0;overflow:auto;display:flex;flex-direction:column;gap:12px}
[data-taichi-official-doc] .tod-review-list{border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);padding:4px 16px}
[data-taichi-official-doc] .tod-issue-group{padding:12px 0;border-bottom:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-issue-group:last-child{border-bottom:0}
[data-taichi-official-doc] .tod-issue-main{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-sev{font-size:11px;line-height:16px;padding:0 6px;border-radius:var(--dsw-radius-md,10px);border:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-sev-p0{color:var(--dsw-alias-state-error-primary)}
[data-taichi-official-doc] .tod-sev-p1{color:var(--dsw-alias-state-warning-primary)}
[data-taichi-official-doc] .tod-sev-p2{color:var(--dsw-alias-label-secondary)}
[data-taichi-official-doc] .tod-ref,[data-taichi-official-doc] .tod-rule,[data-taichi-official-doc] .tod-count{font-size:11px;color:var(--dsw-alias-label-tertiary)}
[data-taichi-official-doc] .tod-fix{margin:4px 0 0;color:var(--dsw-alias-state-success-primary)}
[data-taichi-official-doc] .tod-reason,[data-taichi-official-doc] .tod-original{margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:12px}
[data-taichi-official-doc] .tod-review-row{display:flex;justify-content:space-between;align-items:center;gap:8px}
[data-taichi-official-doc] .tod-ai-actions{display:flex;align-items:center;gap:8px;flex:none}
[data-taichi-official-doc] .tod-issue-hint{opacity:.72}
[data-taichi-official-doc] .tod-ai-item{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--dsw-alias-border-l2)}
[data-taichi-official-doc] .tod-linkish{appearance:none;border:0;padding:0;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;line-height:22px;cursor:pointer}
[data-taichi-official-doc] .tod-linkish:hover{text-decoration:underline}
[data-taichi-official-doc] .tod-linkish:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-taichi-official-doc] .tod-md-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack]{width:210mm}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}
[data-taichi-official-doc] .tod-md-preview [data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin:0 0 8px;padding:0}
@media (max-width:1100px){
  [data-taichi-official-doc] .tod-split,[data-taichi-official-doc] .tod-review-split{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-cfg-grid{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:560px){
  [data-taichi-official-doc] .tod-stats-grid{grid-template-columns:1fr}
  [data-taichi-official-doc] .tod-stat{min-height:72px;padding:12px 14px}
}
[data-tod-sidebar-host]{display:none;box-sizing:border-box;width:100%;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}
[data-tod-nav]{display:flex;flex-direction:column;gap:2px;box-sizing:border-box;width:100%;min-width:0;height:100%;padding:8px 0;overflow:auto;color:var(--dsw-alias-label-primary);font-size:14px;line-height:22px}
html[data-tod-active] [data-slot="sidebar.quickSwitcher"],
html[data-tod-active] [data-slot="sidebar.primaryNavigation"],
html[data-tod-active] [data-dsh-sidebar-new-session],
html[data-tod-active] [data-tod-sidebar-hide]{display:none!important}
html[data-tod-active] [data-tod-sidebar-root] [data-sidebar-scrollport]{grid-template-rows:8px max-content 2px minmax(0,1fr)}
[data-tod-sidebar-region]{position:relative;min-width:0;min-height:0}
[data-tod-sidebar-host]{position:absolute;z-index:20;inset:0;display:none;min-width:0;min-height:0;padding:8px 6px;overflow:hidden;background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base))}
html[data-tod-active] [data-tod-sidebar-host]{display:flex}
[data-sidebar-collapsed] [data-tod-sidebar-host]{display:none!important}
[data-tod-nav] button{appearance:none;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:7px 10px;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;line-height:22px;text-align:start;white-space:nowrap;cursor:pointer;user-select:none}
[data-tod-nav] button:hover,[data-tod-nav] button[aria-current=page]{background:var(--dsw-alias-interactive-bg-hover)}
[data-tod-nav] button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
[data-tod-nav] svg{flex:none;width:16px;height:16px}
[data-tod-nav] span{min-width:0;overflow:hidden;text-overflow:ellipsis}
[data-tod-nav][data-wide=false] button{justify-content:center;width:36px;padding:7px 0}
[data-tod-nav][data-wide=false] span{display:none}
[data-tod-nav] .tod-nav-group{display:flex;flex-direction:column;gap:2px}
[data-tod-nav] .tod-nav-parent{display:flex;align-items:center;gap:2px;width:100%}
[data-tod-nav] .tod-nav-parent>button[data-tod-nav-main]{flex:1;min-width:0}
[data-tod-nav] .tod-nav-toggle{appearance:none;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;min-height:36px;padding:0;border:0;border-radius:var(--dsw-radius-md,10px);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
[data-tod-nav] .tod-nav-toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}
[data-tod-nav] .tod-nav-children{display:flex;flex-direction:column;gap:2px;margin:2px 0 4px 24px}
[data-tod-nav] .tod-nav-children button{min-height:32px;padding:5px 8px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
[data-tod-nav] .tod-nav-children button[aria-current=page]{color:var(--dsw-alias-label-primary);font-weight:600}
[data-tod-nav] .tod-nav-label{margin:14px 10px 4px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}
[data-tod-a4-wrap]{display:flex;flex-direction:column;gap:8px;min-width:0}
[data-tod-a4-toolbar]{display:flex;flex:none;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-end;margin:0 0 8px;padding:0}
[data-tod-a4-stage]{overflow:auto;scrollbar-gutter:stable;padding:16px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);max-height:70vh}
[data-tod-a4-scaler]{position:relative;margin:0 auto;overflow:hidden}
[data-tod-a4-measure]{position:absolute;left:-10000px;top:0;width:210mm;padding:37mm 26mm 35mm 28mm;visibility:hidden;pointer-events:none;box-sizing:border-box;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}
[data-tod-a4-stack]{display:flex;flex-direction:column;gap:24px;align-items:center;width:210mm}
[data-tod-a4-stack][data-fit]{width:100%}
[data-tod-a4-page]{width:210mm;height:297mm;min-height:297mm;max-height:297mm;margin:0;overflow:hidden;box-sizing:border-box;background:#fff;color:#111;box-shadow:0 1px 4px rgba(0,0,0,.12);padding:37mm 26mm 35mm 28mm;transform-origin:top left;font-family:仿宋,FangSong,STFangsong,serif;font-size:16pt;line-height:28pt}
[data-tod-a4-page] .tod-title,[data-tod-a4-measure] .tod-title{font-family:方正小标宋简体,宋体,SimSun,serif;font-size:22pt;text-align:center;line-height:33pt;margin:0 0 18pt}
[data-tod-a4-page] .tod-recipient,[data-tod-a4-measure] .tod-recipient{text-align:left;margin:0 0 12pt}
[data-tod-a4-page] .tod-body,[data-tod-a4-measure] .tod-body{text-align:justify;text-indent:2em;margin:0}
[data-tod-a4-page] .tod-heading,[data-tod-a4-measure] .tod-heading{font-family:黑体,SimHei,sans-serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-2,[data-tod-a4-measure] .tod-heading-2{font-family:楷体,KaiTi,STKaiti,serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-3,[data-tod-a4-measure] .tod-heading-3{font-family:仿宋,FangSong,STFangsong,serif;font-weight:400;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-heading-4,[data-tod-a4-measure] .tod-heading-4{font-family:仿宋,FangSong,STFangsong,serif;text-indent:2em;margin:12pt 0 0}
[data-tod-a4-page] .tod-signature,[data-tod-a4-page] .tod-date,[data-tod-a4-measure] .tod-signature,[data-tod-a4-measure] .tod-date{text-align:right;margin:18pt 4em 0 0}
[data-tod-a4-page] .tod-header-org,[data-tod-a4-measure] .tod-header-org{margin:0 0 8pt;color:#e00000;font-family:方正小标宋简体,宋体,SimSun,serif;font-size:30pt;line-height:42pt;text-align:center;text-indent:0}
[data-tod-a4-page] .tod-header-number,[data-tod-a4-measure] .tod-header-number{margin:0 0 8pt;text-align:center;text-indent:0}
[data-tod-a4-page] .tod-header-meta,[data-tod-a4-measure] .tod-header-meta{display:flex;justify-content:space-between;align-items:baseline;gap:12pt;margin:0 0 8pt;font-size:16pt;text-indent:0}
[data-tod-a4-page] .tod-header-signer,[data-tod-a4-measure] .tod-header-signer{display:inline-flex;gap:0.5em;white-space:nowrap}
[data-tod-a4-page] .tod-header-signer-name,[data-tod-a4-measure] .tod-header-signer-name{min-width:4em}
[data-tod-a4-page]{position:relative}
[data-tod-a4-page] .tod-page-number{position:absolute;bottom:12mm;font-size:14pt;line-height:1;color:#111}
[data-tod-a4-page] .tod-stamp{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;object-fit:contain;pointer-events:none}
[data-tod-a4-page] .tod-stamp-placeholder{position:absolute;right:36mm;bottom:48mm;width:42mm;height:42mm;border:1px dashed #c00;color:#c00;display:flex;align-items:center;justify-content:center;font-size:12pt;pointer-events:none}
[data-tod-a4-page] .tod-red-line,[data-tod-a4-measure] .tod-red-line{height:0;margin:8pt 0 18pt;border:0;border-bottom:2.25pt solid #c00000;text-indent:0}
[data-tod-a4-page] .tod-footer-line,[data-tod-a4-measure] .tod-footer-line{height:0;margin:18pt 0 8pt;border:0;border-top:1.5pt solid #111;text-indent:0}
[data-tod-a4-page] .tod-footer-info,[data-tod-a4-measure] .tod-footer-info{margin:0;font-size:14pt;text-align:right;text-indent:0}
[data-tod-a4-page] .tod-cc,[data-tod-a4-measure] .tod-cc{margin:0 0 4pt;font-size:14pt;text-align:left;text-indent:0}
[data-tod-a4-page] .tod-bold,[data-tod-a4-measure] .tod-bold{font-weight:700}
[data-tod-a4-page] table,[data-tod-a4-measure] table{width:100%;border-collapse:collapse;margin:12pt 0;font-size:14pt}
[data-tod-a4-page] td,[data-tod-a4-page] th,[data-tod-a4-measure] td,[data-tod-a4-measure] th{border:1px solid #333;padding:4pt 6pt;text-align:left}
.tod-modal-body{display:flex;flex-direction:column;gap:12px;min-width:0}
.tod-modal-body .tod-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.tod-modal-body .tod-field>span{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.tod-modal-body textarea,.tod-modal-body select{width:100%;min-height:32px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,10px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}
.tod-modal-body textarea{min-height:88px;resize:vertical}
.tod-modal-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:8px}
.tod-modal-actions .tod-zoom-group{margin-right:auto}
.tod-modal-wide{width:min(720px,calc(100vw - 32px))}
.tod-modal-preview-shell{width:min(960px,calc(100vw - 32px))}
.tod-modal-preview{display:flex;flex-direction:column;min-width:0;min-height:min(70vh,720px);height:min(70vh,720px);overflow:hidden}
.tod-modal-preview>[data-tod-a4-wrap]{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;height:100%;overflow:hidden}
.tod-modal-preview [data-tod-a4-stage]{position:relative;container-type:inline-size;flex:1 1 auto;min-height:0;height:100%;max-height:none;overflow:auto;scrollbar-gutter:stable;border:0;border-radius:var(--dsw-radius-md,10px);padding:24px 20px;background:var(--dsw-alias-bg-layer-2)}
.tod-modal-preview [data-tod-a4-scaler][data-fit]{width:100%;height:auto;overflow:visible}
.tod-modal-preview [data-tod-a4-stack]{width:210mm}
.tod-modal-preview [data-tod-a4-stack][data-fit]{width:100%;align-items:center}
.tod-modal-preview [data-tod-a4-page]{box-shadow:0 1px 3px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent),0 4px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}
.tod-modal-preview [data-tod-a4-page][data-fit]{zoom:max(0.25, min(2, tan(atan2(100cqi, 793.7007874px))));transform:none}
.tod-modal-body .tod-check{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-primary)}
.tod-modal-body .tod-rule-row{display:flex;flex-direction:column;gap:8px}
.tod-modal-body .tod-cfg-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (prefers-reduced-motion:reduce){
  [data-taichi-official-doc] *,.tod-modal-body *{transition:none!important;animation:none!important}
}
#tod-print-root{display:none}
@page{size:A4;margin:0}
@media print{
  body *{visibility:hidden!important}
  [data-tod-a4-print],[data-tod-a4-print] *{visibility:visible!important}
  html.tod-printing,html.tod-printing body{margin:0!important;padding:0!important;height:auto!important;overflow:visible!important;background:#fff!important}
  html.tod-printing body>*:not(#tod-print-root){display:none!important}
  #tod-print-root{display:block!important;position:static!important;width:210mm!important;margin:0!important;padding:0!important;background:#fff!important}
  [data-tod-a4-toolbar],[data-tod-a4-measure]{display:none!important}
  [data-tod-a4-stage]{padding:0!important;margin:0!important;overflow:visible!important;background:transparent!important;border:0!important;box-shadow:none!important;max-height:none!important}
  [data-tod-a4-scaler],[data-tod-a4-stack]{transform:none!important;zoom:1!important;width:210mm!important;height:auto!important;margin:0!important;gap:0!important;overflow:visible!important}
  [data-tod-a4-page]{box-shadow:none!important;margin:0!important;transform:none!important;zoom:1!important;width:210mm!important;height:297mm!important;min-height:297mm!important;max-height:297mm!important;overflow:hidden!important;page-break-after:always;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  [data-tod-a4-page]:last-child{page-break-after:auto;break-after:auto}
}
`
