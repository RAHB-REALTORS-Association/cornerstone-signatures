# Administrator and user guide

## How delivery works

Directory staff data, template design, and publishing are separate. Outlook sends the current From address to the service, which checks eligibility and chooses the highest-priority matching active deployment. Personal values, organization settings, location mappings, taglines, and custom tags are merged only when the signature is requested.

Draft changes never affect users until published. A publication stores an immutable template snapshot. A limited-audience signature with a higher integer priority overrides the all-staff default; unpublishing it makes members fall back to their next match.

## IT administration

- **Staff & access:** edit applicability, picker visibility, title/location/phone overrides, roles, self-service permissions, and shared-mailbox identity. Bulk actions retain selections. Block adds an exact address to the Entra exclusions and removes the local record.
- **Audiences:** create reusable groups for limited deployments. Audiences with no active deployment may be deleted while historical audit references remain.
- **Deployments:** inspect, reprioritize, schedule, cancel, or unpublish deployments. Unpublishing the default leaves unmatched users without an automated signature.
- **Audit log:** search activity and export it for review.
- **Manage:** set organization name and URLs, map Entra office locations to exact output strings (including one optional fallback for blank values), maintain and reorder approved professional designations, configure sync filters/schedules/defaults, and export or import the database.

Entra synchronization refreshes directory fields and photos while preserving local overrides, roles, visibility, applicability, preferences, and audience membership. Deleting an eligible person is temporary; a later sync recreates them. Blocking prevents that.

For shared mailboxes, **Signed-in employee** uses the sender's eligibility but renders the authenticated employee's personal details. **This account / mailbox** renders the mailbox record itself. Aliases and Microsoft 365 Groups are not equivalent to Exchange shared mailboxes and should be tested.

## Communications administration

- **Signature templates:** create visual MJML or direct HTML templates, duplicate them, preview per user, save drafts, publish now, or schedule a publication.
- **Audiences:** maintain membership and select an audience while publishing.
- **Tags:** manage safe plain-text custom merge values.
- **Taglines editor:** manage the approved phrases available to templates and permitted users.

The first template is protected from deletion. Other templates can be deleted only when they have no active deployment or pending schedule.

Built-in merge tags include:

```text
{{displayName}} {{firstName}} {{lastName}} {{title}}
{{phone}} {{phoneNumber}} {{extension}} {{email}} {{officeLocation}} {{locations}} {{tagline}} {{designations}}
{{organizationName}} {{websiteUrl}} {{facebookUrl}} {{instagramUrl}}
{{linkedinUrl}} {{xUrl}} {{threadsUrl}} {{blueskyUrl}} {{youtubeUrl}}
```

`{{phone}}` is the full business phone. `{{phoneNumber}}` and `{{extension}}` split it at a trailing extension such as `x250`, `ext. 250`, or `;ext=250`.

Custom tags are plain text, cannot replace built-ins, and update dynamically without republishing. Directory and custom values are HTML-escaped. MJML is compiled on the server; filesystem-backed `<mj-include>` is rejected.

## Staff use

In supported Outlook clients, opening a new compose automatically inserts the assigned signature. Changing From reevaluates it. The task-pane button previews the assignment and **Refresh signature** reapplies it to the current draft.

The root page is for preview and manual copying when an email client is unsupported. When IT enables the individual permissions, a user can also pause automatic delivery and/or choose an approved tagline there. Staff may select any administrator-approved professional designations; templates render those selections through `{{designations}}`.

The dashboard records aggregate successful-delivery analytics for the last 30 days and presents client-family and From-address distributions as pie charts. Dashboard and chart totals of 10,000 or more use compact notation, such as `10K` or `1M`; hover over a total for the exact count, which is also available to screen readers. The platform and version detail list scrolls independently; keyboard users can focus it and use the arrow keys to scroll. Chart legends stack below the chart in narrow cards.

Office diagnostics distinguish Classic Outlook for Windows, desktop Outlook for Mac, new Outlook for Windows, Outlook on the web by underlying operating system, Outlook for iOS/iPadOS, and Outlook for Android. Client builds are recorded where Microsoft exposes them; web browser versions are used for Outlook on the web. Microsoft does not reliably identify whether an alternate From address is specifically a shared mailbox, delegated user, or another send-as target, so those cases are intentionally grouped together.

## Staff directory

`/directory` lists everyone who is visible in the staff picker and whose Entra account is enabled. It shows each person's name, title, team, office, extension, phone, and email. The list updates with every Entra sync, so no one has to maintain a separate spreadsheet. The page is protected by the same Cloudflare Access sign-in as the signature picker; link to it from intranet pages for staff only.

Values come from Entra and the overrides in **Staff & access**:

- **Team** is the Entra **Department** field.
- **Office** follows the office location override, then Entra **Office location**.
- **Extension** is read from the end of the business phone (Entra **Business phone**, or the phone override), for example `905-555-0100 x250` or `905-555-0100 ext. 250`. Enter extensions that way in Entra. The same phone, including the extension, appears in `{{phone}}` in signatures.

People are listed alphabetically by name. Click a column heading to sort by it, and click again to reverse the order. Administrators see an **Admin** link in the header, and the admin sidebar links back to the signature page and the directory.

Turning off **Visible in staff picker** also removes the person from the directory.

If a signature does not appear, confirm the From address is a managed applicable record with a matching published deployment, remove any old Outlook automatic signature, restart the client, and inspect server Outlook diagnostics. Classic Outlook can remain in the Windows notification area after its window closes.
