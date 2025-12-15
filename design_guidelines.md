# Design Guidelines: Arabic RTL Workshop Landing Page

## Design Approach
**System-Based Approach**: Minimal, content-focused design prioritizing media consumption and readability for Arabic educational content. Inspired by YouTube's clean video presentation and Medium's typography-first approach.

## Core Design Principles
1. **RTL-First**: All layouts, spacing, and text alignment optimized for right-to-left reading
2. **Content Hierarchy**: Clear visual progression through intro → videos → downloadable resources
3. **Media Prominence**: Videos as primary visual elements, generous sizing for engagement
4. **Breathing Room**: Spacious layout prevents cognitive overload

## Typography System

**Arabic Font Stack**: 
- Primary: 'Cairo' or 'Tajawal' (Google Fonts)
- Weight range: 400 (regular), 600 (semibold), 700 (bold)

**Type Hierarchy**:
- Intro Text: text-2xl md:text-3xl lg:text-4xl, font-semibold, leading-relaxed
- Section Labels: text-lg md:text-xl, font-semibold
- Supporting Text: text-base md:text-lg
- Utilize Tailwind's RTL utilities (text-right, dir="rtl")

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- Container padding: px-4 md:px-8 lg:px-16
- Vertical spacing between sections: space-y-12 md:space-y-16
- Component internal padding: p-6 md:p-8

**Container Structure**:
- Single-column centered layout: max-w-4xl mx-auto
- Full-width viewport usage: min-h-screen with py-12 md:py-16
- No viewport forcing - natural content flow

## Component Specifications

**Intro Section**:
- Prominent placement at top
- Centered text alignment (text-center despite RTL for this ceremonial text)
- Rich background treatment (subtle gradient or soft geometric pattern)
- Generous padding: py-16 md:py-20

**Video Embeds**:
- Aspect ratio: 16:9 (aspect-video)
- Full container width with responsive iframe
- Uniform spacing between videos: mb-12 md:mb-16
- Each video in card container: rounded-2xl overflow-hidden, subtle shadow

**Link Cards** (Audio & Presentation):
- Interactive card design: p-6 md:p-8, rounded-xl
- Clear icon + label + description layout
- Hover state: subtle lift effect (transform scale)
- External link indicator (arrow/icon aligned to left for RTL)
- Stacked layout with gap-6

## Visual Treatments

**Cards/Containers**:
- Border radius: rounded-xl to rounded-2xl
- Shadows: shadow-md on cards, shadow-lg on hover
- Borders: Optional subtle border (border border-gray-200 equivalent)

**Interactive Elements**:
- Link cards: Smooth transition on hover (transition-all duration-300)
- Clear clickable affordance through scale/shadow changes
- Focus states: ring-2 ring-offset-2 for accessibility

## Accessibility & RTL Considerations

- `dir="rtl"` on root element
- `lang="ar"` attribute
- Logical properties for spacing (use start/end instead of left/right where applicable)
- Sufficient contrast ratios for all text
- Keyboard navigation support for all interactive elements
- ARIA labels in Arabic for screen readers

## Content Strategy

**Single-Flow Narrative**:
1. Hero intro with workshop context (generous vertical space)
2. Sequential video presentation (numbered or labeled)
3. Downloadable resources section (clearly separated)

**Whitespace Usage**:
- Never cramped - minimum py-12 between major sections
- Generous padding around intro text
- Videos get breathing room with consistent margins

## Component Library

**Video Container**:
- Responsive iframe wrapper
- Loading state consideration
- Optional title/caption below video

**Resource Link Card**:
- Icon (Google Drive icon from icon library)
- Title in bold
- Descriptive text
- External link affordance
- Hover interaction

**No Navigation/Footer**: Single-purpose page requires no persistent UI chrome

## Performance Considerations
- Lazy loading for YouTube embeds (loading="lazy")
- Minimal animation - only subtle hover states
- Optimized font loading (font-display: swap)

This design prioritizes clarity, professionalism, and cultural appropriateness for Arabic-speaking audiences attending an academic coaching forum.