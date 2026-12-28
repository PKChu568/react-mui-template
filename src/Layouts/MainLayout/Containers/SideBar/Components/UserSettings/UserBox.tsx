import React from 'react'
import { Avatar, Box, Typography, ButtonBase, Popover, Badge, type Theme, useTheme, Button, Divider } from '@mui/material'
import { FiMoreVertical } from 'react-icons/fi'
import { useSession } from '@/Authentication/SessionContext'
import { useAppDispatch } from '@/Store/hooks'
import { api } from '@/Services/Functions/BaseApi'
import { useGetCurrentUserQuery } from '@/Services/Users'
import AccountSettingsDrawer from './AccountSettingsDrawer'
import { useProfilePicture } from './Hooks/useProfilePicture'

import { TruncatedText } from '@/Common/Components/TruncatedText'

interface UserBoxProps {
	mini?: boolean;
}

const UserBox: React.FC<UserBoxProps> = ({ mini = false }) => {
	const theme = useTheme();

	// Fetch current user data
	const { data: currentUser, isError } = useGetCurrentUserQuery();

	// Fetch profile picture with authentication (using ID for shared cache)
	const { imageUrl: profilePictureUrl } = useProfilePicture(currentUser?.userId, currentUser?.profilePictureUrl);


	// Construct user data from API response
	const user = React.useMemo(() => {
		if (!currentUser) {
			return {
				name: isError ? 'Guest' : 'Loading...',
				email: '',
				role: '',
				initials: 'U',
			};
		}

		return {
			name: `${currentUser.firstName} ${currentUser.lastName}`,
			email: currentUser.email,
			role: currentUser.roleName,
			initials: `${currentUser.firstName?.[0] || ''}${currentUser.lastName?.[0] || ''}`.toUpperCase() || 'U',
		};
	}, [currentUser, isError]);

	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null)
	const open = Boolean(anchorEl)

	const [accountDrawerOpen, setAccountDrawerOpen] = React.useState(false)

	const handleClick = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget)
	}

	const handleClose = () => {
		setAnchorEl(null)
	}

	const { authEnabled, signOut } = useSession()
	const dispatch = useAppDispatch()

	const handleLogout = async () => {
		// Clear RTK Query cache before logout
		dispatch(api.util.resetApiState())

		// Trigger OIDC sign-out redirect and close the popover.
		try {
			await signOut()
		} catch {
			// If redirect fails for some reason, still close popover.
			// console.error('Signout redirect failed', err)
		}
		handleClose()
	}

	const handleViewAccount = () => {
		// Open account settings drawer
		setAccountDrawerOpen(true)
		handleClose()
	}

	return (
		<>
			<ButtonBase
				sx={{
					p: mini ? 0.5 : 1,
					pl: mini ? 'calc(50% - 16px)' : 1,
					width: '100%',
					borderRadius: 1,
					border: mini ? 'none' : '1px solid',
					borderColor: theme.palette.divider,
					bgcolor: mini ? 'transparent' : 'background.default',
					justifyContent: 'flex-start',
					transition: 'all ease-in-out'
				}}
				aria-label="Open user menu"
				onClick={handleClick}
			>
				<Box display="flex" alignItems="center" width="100%" justifyContent="flex-start">
					<Badge
						overlap="circular"
						anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
						variant="dot"
						sx={{
							'& .MuiBadge-badge': {
								backgroundColor: theme.palette.success.main,
								color: theme.palette.success.main,
								width: 6,
								height: 6,
								minWidth: 'auto',
								padding: 0,
								borderRadius: '50%',
								boxShadow: (theme: Theme) => `0 0 0 2px ${theme.palette.background.paper}`,
								'&::after': {
									position: 'absolute',
									top: 0,
									left: 0,
									width: '100%',
									height: '100%',
									borderRadius: '50%',
									animation: 'ripple 1.2s infinite ease-in-out',
									border: '1px solid currentColor',
									content: '""',
								},
							},
							'@keyframes ripple': {
								'0%': {
									transform: 'scale(.8)',
									opacity: 1,
								},
								'100%': {
									transform: 'scale(2.4)',
									opacity: 0,
								},
							},
						}}
					>
						<Avatar
							sx={{
								width: mini ? 32 : 40,
								height: mini ? 32 : 40,
								fontSize: mini ? 16 : 20,
								fontWeight: 600,
								bgcolor: theme.palette.primary.light,
								color: theme.palette.primary.main,
							}}
							alt={user.name}
							src={profilePictureUrl}
						>
							{user.initials}
						</Avatar>
					</Badge>
					{!mini && (
						<>
							<Box display="flex" flexDirection="column" alignItems="flex-start" ml={1.5} flex={1} sx={{ minWidth: 0 }}>
								<TruncatedText
									text={user.name}
									variant="subtitle2"
									color="text.primary"
									sx={{ fontWeight: 'bold', lineHeight: 1.2, width: '100%', textAlign: 'left', display: 'block' }}
								/>
								<TruncatedText
									text={user.role}
									variant="caption"
									color="text.secondary"
									sx={{ fontSize: 10, mt: 0.5, width: '100%', textAlign: 'left', display: 'block' }}
								/>
							</Box>
							<FiMoreVertical style={{ color: theme.palette.text.secondary, fontSize: 16 }} />
						</>
					)}
				</Box>
			</ButtonBase>
			<Popover
				anchorEl={anchorEl}
				open={open}
				onClose={handleClose}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				transformOrigin={{ vertical: 'bottom', horizontal: 'left' }}
				slotProps={{
					paper: {
						sx: {
							width: 360,
							borderRadius: 1,
							boxShadow: (theme: Theme) => theme.shadows[8],
							mt: 0,
							ml: 1,
							p: 2
						},
					},
				}}
			>
				<Box display="flex" flexDirection="column">
					{/* User Info Section */}
					<Box display="flex" alignItems="center" mb={2}>
						<Avatar
							sx={{
								width: 56,
								height: 56,
								fontSize: 20,
								fontWeight: 600,
								bgcolor: theme.palette.primary.light,
								color: theme.palette.primary.main,
							}}
							alt={user.name}
							src={profilePictureUrl}
						>
							{user.initials}
						</Avatar>
						<Box display="flex" flexDirection="column" ml={2} flex={1}>
							<Typography variant="subtitle1" fontWeight={600} color="text.primary" lineHeight={1.3}>
								{user.name}
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
								{user.email}
							</Typography>
							<Typography variant="caption" color="text.secondary" sx={{ fontSize: 11, mt: 0.3 }}>
								{user.role}
							</Typography>
						</Box>
					</Box>

					<Divider />

					{/* Action Buttons */}
					<Box display="flex" justifyContent="space-between" width="100%" mt={1}>
						<Button
							variant="text"
							onClick={handleViewAccount}
							sx={{
								color: theme.palette.primary.main,
								fontWeight: 600,
								textTransform: 'none',
								fontSize: 14,
								py: 0.75,
							}}
						>
							View account
						</Button>
						{authEnabled && <Button
							variant="text"
							onClick={handleLogout}
							sx={{
								color: theme.palette.primary.main,
								fontWeight: 600,
								textTransform: 'none',
								fontSize: 14,
								py: 0.75,
							}}
						>
							Sign out
						</Button>}
					</Box>
				</Box>
			</Popover>

			<AccountSettingsDrawer
				open={accountDrawerOpen}
				onClose={() => setAccountDrawerOpen(false)}
			/>
		</>
	)
}

export default UserBox
