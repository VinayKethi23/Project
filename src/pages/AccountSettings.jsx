export default function AccountSettings() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-white p-6 border-b">
                <h2 className="text-lg font-semibold">
                    Account Settings
                </h2>
            </div>

            <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                    <img
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        className="w-16 h-16 rounded-full"
                    />

                    <div>
                        <p className="font-semibold">Marry Doe</p>
                        <p className="text-gray-500 text-sm">
                            marry@gmail.com
                        </p>
                    </div>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur sadipscing elitr,
                    sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
                </p>
            </div>

        </div>
    );
}